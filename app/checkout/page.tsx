"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { Checkbox } from "@/components/ui/checkbox"
import { CreditCard, Truck, Package, MapPin, Store, Banknote, Mail } from "lucide-react"
import Link from "next/link"
import { useCart } from "@/lib/cart-context"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/lib/auth-context"
import { useOrders } from "@/lib/orders-context"

const DELIVERY_OPTIONS = [
  {
    id: "nova-poshta-warehouse",
    icon: Truck,
    title: "Нова Пошта (відділення)",
    time: "1-3 робочі дні",
    basePrice: 60,
    freeFrom: 500,
    requiresAddress: false,
  },
  {
    id: "nova-poshta-courier",
    icon: Package,
    title: "Нова Пошта (кур'єр)",
    time: "1-3 робочі дні",
    basePrice: 90,
    freeFrom: 500,
    requiresAddress: true,
  },
  {
    id: "kyiv-courier",
    icon: MapPin,
    title: "Кур'єр по Києву",
    time: "Наступного дня",
    basePrice: 100,
    freeFrom: null, // no free threshold
    requiresAddress: true,
  },
  {
    id: "pickup",
    icon: Store,
    title: "Самовивіз",
    time: "У день замовлення",
    basePrice: 0,
    freeFrom: null,
    requiresAddress: false,
  },
]

// Payment options vary by delivery method
function getPaymentOptions(deliveryMethodId: string) {
  const cardOption = { id: "card", icon: CreditCard, title: "Банківська картка", desc: "Visa, Mastercard" }
  const codOption = { id: "cod", icon: Banknote, title: "Накладений платіж", desc: "Оплата при отриманні (+2% + 20 грн)" }
  const cashCourierOption = { id: "cash-courier", icon: Banknote, title: "Готівкою кур'єру", desc: "Оплата при отриманні" }
  const cashStoreOption = { id: "cash-store", icon: Store, title: "Оплатити в магазині", desc: "Готівкою або карткою при отриманні" }

  switch (deliveryMethodId) {
    case "nova-poshta-warehouse":
    case "nova-poshta-courier":
      // Nova Poshta: card online or cash on delivery (накладений платіж)
      return [cardOption, codOption]
    case "kyiv-courier":
      // Kyiv courier: card online or cash to courier
      return [cardOption, cashCourierOption]
    case "pickup":
      // Pickup: card online or pay in store
      return [cardOption, cashStoreOption]
    default:
      return [cardOption, codOption]
  }
}

function getDeliveryFee(methodId: string, subtotal: number): number {
  const opt = DELIVERY_OPTIONS.find((o) => o.id === methodId)
  if (!opt) return 0
  if (opt.basePrice === 0) return 0
  if (opt.freeFrom !== null && subtotal >= opt.freeFrom) return 0
  return opt.basePrice
}

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart()
  const router = useRouter()
  const { toast } = useToast()
  const { isAuthenticated, isLoaded, user } = useAuth()
  const { addOrder } = useOrders()
  const [isProcessing, setIsProcessing] = useState(false)
  const [deliveryMethod, setDeliveryMethod] = useState("nova-poshta-warehouse")
  const [paymentMethod, setPaymentMethod] = useState("card")

  const deliveryFee = getDeliveryFee(deliveryMethod, totalPrice)
  const finalTotal = totalPrice + deliveryFee
  const selectedDelivery = DELIVERY_OPTIONS.find((o) => o.id === deliveryMethod)
  const requiresAddress = selectedDelivery?.requiresAddress ?? false
  const paymentOptions = getPaymentOptions(deliveryMethod)

  // Reset payment method when delivery changes if current selection is not available
  useEffect(() => {
    const available = getPaymentOptions(deliveryMethod)
    if (!available.some((opt) => opt.id === paymentMethod)) {
      setPaymentMethod(available[0]?.id || "card")
    }
  }, [deliveryMethod, paymentMethod])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (isLoaded && !isAuthenticated) {
      toast({
        title: "Потрібен вхід",
        description: "Увійдіть до акаунту, щоб оформити замовлення",
      })
      router.push("/login")
      return
    }

    setIsProcessing(true)

    const formData = new FormData(e.currentTarget)
    const firstName = String(formData.get("firstName") || "")
    const lastName = String(formData.get("lastName") || "")
    const email = String(formData.get("email") || "")
    const phone = String(formData.get("phone") || "")
    const city = String(formData.get("city") || "")
    const warehouse = String(formData.get("warehouse") || "")
    const notes = String(formData.get("notes") || "")

    // Simulate order processing latency
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const order = addOrder({
      items: items.map((item) => ({
        id: item.id,
        title: item.title,
        author: item.author,
        price: item.price,
        image: item.image,
        quantity: item.quantity,
      })),
      subtotal: totalPrice,
      deliveryFee,
      total: finalTotal,
      customer: { firstName, lastName, email, phone },
      delivery: {
        method: selectedDelivery?.title || deliveryMethod,
        city,
        warehouse,
      },
      paymentMethod: paymentOptions.find((p) => p.id === paymentMethod)?.title || paymentMethod,
      notes: notes || undefined,
    })

    if (!order) {
      setIsProcessing(false)
      toast({
        title: "Не вдалося оформити замовлення",
        description: "Спробуйте ще раз",
      })
      return
    }

    // Show toast about payment details sent to email
    if (paymentMethod === "card") {
      toast({
        title: "Деталі оплати надіслано",
        description: `Інструкції з оплати надіслано на ${user?.email || email}`,
      })
    }

    clearCart()
    setIsProcessing(false)
    router.push(`/order-success?id=${encodeURIComponent(order.id)}`)
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center px-4">
          <Package className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
          <h1 className="text-4xl font-bold mb-4">Кошик порожній</h1>
          <p className="text-muted-foreground mb-8 text-lg">Додайте товари до кошика перед оформленням замовлення</p>
          <Button size="lg" asChild>
            <Link href="/catalog">Переглянути каталог</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-b from-muted/50 to-background py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Оформлення замовлення</h1>
          <p className="text-muted-foreground">Заповніть форму для завершення покупки</p>
        </div>
      </section>

      {/* Checkout Form */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <form onSubmit={handleSubmit}>
            <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {/* Form Fields */}
              <div className="lg:col-span-2 space-y-6">
                {/* Contact Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                        1
                      </div>
                      Контактна інформація
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">Ім'я *</Label>
                        <Input id="firstName" name="firstName" placeholder="Іван" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Прізвище *</Label>
                        <Input id="lastName" name="lastName" placeholder="Петренко" required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input id="email" name="email" type="email" placeholder="ivan@example.com" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Телефон *</Label>
                      <Input id="phone" name="phone" type="tel" placeholder="+380 (XX) XXX-XX-XX" required />
                    </div>
                  </CardContent>
                </Card>

                {/* Delivery Method */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                        2
                      </div>
                      Спосіб доставки
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <RadioGroup value={deliveryMethod} onValueChange={setDeliveryMethod} className="space-y-3">
                      {DELIVERY_OPTIONS.map((opt) => {
                        const fee = getDeliveryFee(opt.id, totalPrice)
                        const Icon = opt.icon
                        return (
                          <div
                            key={opt.id}
                            className={`flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:bg-muted/50 transition-colors ${deliveryMethod === opt.id ? "border-primary bg-primary/5" : ""}`}
                          >
                            <RadioGroupItem value={opt.id} id={opt.id} />
                            <Label htmlFor={opt.id} className="flex-1 cursor-pointer">
                              <div className="flex items-center gap-3">
                                <Icon className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                                <div>
                                  <p className="font-medium">{opt.title}</p>
                                  <p className="text-sm text-muted-foreground">{opt.time}</p>
                                </div>
                              </div>
                            </Label>
                            <span className="font-medium text-sm whitespace-nowrap">
                              {fee === 0 ? "Безкоштовно" : `${fee} грн`}
                            </span>
                          </div>
                        )
                      })}
                    </RadioGroup>

                    {totalPrice < 500 && (
                      <p className="text-xs text-muted-foreground mt-3">
                        Безкоштовна доставка Новою Поштою при замовленні від 500 грн
                      </p>
                    )}

                    {/* Address fields - shown based on delivery type */}
                    {deliveryMethod !== "pickup" && (
                      <div className="mt-4 space-y-4 pt-4 border-t">
                        <div className="space-y-2">
                          <Label htmlFor="city">Місто *</Label>
                          <Input id="city" name="city" placeholder="Київ" required />
                        </div>
                        {requiresAddress ? (
                          <div className="space-y-2">
                            <Label htmlFor="warehouse">Адреса доставки *</Label>
                            <Input
                              id="warehouse"
                              name="warehouse"
                              placeholder="вул. Хрещатик, 1, кв. 10"
                              required
                            />
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <Label htmlFor="warehouse">Відділення *</Label>
                            <Input id="warehouse" name="warehouse" placeholder="Відділення №1" required />
                          </div>
                        )}
                      </div>
                    )}

                    {deliveryMethod === "pickup" && (
                      <div className="mt-4 p-4 rounded-lg bg-muted/50 border">
                        <p className="text-sm font-medium">Адреса самовивозу:</p>
                        <p className="text-sm text-muted-foreground">вул. Хрещатик, 1, Київ</p>
                        <p className="text-xs text-muted-foreground mt-1">Пн-Пт: 9:00-18:00, Сб: 10:00-16:00</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Payment Method */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                        3
                      </div>
                      Спосіб оплати
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
                      {paymentOptions.map((opt) => {
                        const Icon = opt.icon
                        return (
                          <div
                            key={opt.id}
                            className={`flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:bg-muted/50 transition-colors ${paymentMethod === opt.id ? "border-primary bg-primary/5" : ""}`}
                          >
                            <RadioGroupItem value={opt.id} id={`payment-${opt.id}`} />
                            <Label htmlFor={`payment-${opt.id}`} className="flex-1 cursor-pointer">
                              <div className="flex items-center gap-3">
                                <Icon className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                                <div>
                                  <p className="font-medium">{opt.title}</p>
                                  <p className="text-sm text-muted-foreground">{opt.desc}</p>
                                </div>
                              </div>
                            </Label>
                          </div>
                        )
                      })}
                    </RadioGroup>

                    {/* Email notification about payment details */}
                    {paymentMethod === "card" && user?.email && (
                      <div className="mt-4 p-4 rounded-lg bg-blue-50 border border-blue-200 dark:bg-blue-950/30 dark:border-blue-900">
                        <div className="flex items-start gap-3">
                          <div className="flex items-center justify-center h-8 w-8 rounded-full bg-blue-100 dark:bg-blue-900 flex-shrink-0">
                            <CreditCard className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                              Деталі оплати будуть надіслані на вашу пошту
                            </p>
                            <p className="text-sm text-blue-700 dark:text-blue-300 mt-0.5">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Cash payment info for courier/pickup */}
                    {(paymentMethod === "cash-courier" || paymentMethod === "cash-store" || paymentMethod === "cod") && (
                      <div className="mt-4 p-4 rounded-lg bg-amber-50 border border-amber-200 dark:bg-amber-950/30 dark:border-amber-900">
                        <div className="flex items-start gap-3">
                          <div className="flex items-center justify-center h-8 w-8 rounded-full bg-amber-100 dark:bg-amber-900 flex-shrink-0">
                            <Banknote className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-amber-900 dark:text-amber-100">
                              {paymentMethod === "cod"
                                ? "Накладений платіж"
                                : paymentMethod === "cash-store"
                                  ? "Оплата в магазині"
                                  : "Оплата кур'єру"}
                            </p>
                            <p className="text-sm text-amber-700 dark:text-amber-300 mt-0.5">
                              {paymentMethod === "cod"
                                ? "Оплатіть при отриманні у відділенні Нової Пошти. Комісія: 2% + 20 грн"
                                : paymentMethod === "cash-store"
                                  ? "Оплатіть готівкою або карткою при отриманні в магазині"
                                  : "Оплатіть готівкою кур'єру при отриманні замовлення"}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Additional Notes */}
                <Card>
                  <CardHeader>
                    <CardTitle>Коментар до замовлення</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Textarea name="notes" placeholder="Додаткові побажання або коментарі..." rows={4} />
                  </CardContent>
                </Card>

                {/* Terms */}
                <div className="rounded-lg border bg-muted/30 p-4">
                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="terms"
                      required
                      className="mt-0.5 h-5 w-5 flex-shrink-0 border-2 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                    />
                    <label htmlFor="terms" className="text-sm leading-relaxed cursor-pointer select-none">
                      Я погоджуюсь з{" "}
                      <Link href="/terms" className="text-primary hover:underline font-medium">
                        умовами використання
                      </Link>{" "}
                      та{" "}
                      <Link href="/privacy" className="text-primary hover:underline font-medium">
                        політикою конфіденційності
                      </Link>
                    </label>
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <Card className="sticky top-24">
                  <CardHeader>
                    <CardTitle>Ваше замовлення</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Items */}
                    <div className="space-y-3 max-h-[300px] overflow-y-auto">
                      {items.map((item) => (
                        <div key={item.id} className="flex gap-3">
                          <div className="w-16 h-20 rounded overflow-hidden bg-muted flex-shrink-0">
                            <img
                              src={item.image || "/placeholder.svg"}
                              alt={item.title}
                              className="object-cover w-full h-full"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm line-clamp-2">{item.title}</p>
                            <p className="text-sm text-muted-foreground">
                              {item.quantity} × {item.price} грн
                            </p>
                          </div>
                          <p className="font-medium text-sm">{item.price * item.quantity} грн</p>
                        </div>
                      ))}
                    </div>

                    <Separator />

                    {/* Totals */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Товари</span>
                        <span className="font-medium">{totalPrice} грн</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Доставка</span>
                        <span className="font-medium">{deliveryFee === 0 ? "Безкоштовно" : `${deliveryFee} грн`}</span>
                      </div>
                    </div>

                    <Separator />

                    <div className="flex justify-between">
                      <span className="text-lg font-bold">Всього</span>
                      <span className="text-lg font-bold">{finalTotal} грн</span>
                    </div>

                    <Button type="submit" size="lg" className="w-full" disabled={isProcessing}>
                      {isProcessing ? "Обробка..." : "Підтвердити замовлення"}
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      Натискаючи кнопку, ви підтверджуєте замовлення
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </form>
        </div>
      </section>
    </div>
  )
}
