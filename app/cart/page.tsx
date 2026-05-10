"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react"
import Link from "next/link"
import { useCart } from "@/lib/cart-context"

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart()

  const deliveryFee = totalPrice >= 500 ? 0 : 50
  const finalTotal = totalPrice + deliveryFee

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center px-4">
          <ShoppingBag className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
          <h1 className="text-4xl font-bold mb-4">Ваш кошик порожній</h1>
          <p className="text-muted-foreground mb-8 text-lg">Додайте книги до кошика, щоб продовжити покупки</p>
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
          <h1 className="text-4xl font-bold mb-4">Кошик</h1>
          <p className="text-muted-foreground">
            {totalItems} {totalItems === 1 ? "товар" : "товарів"} у вашому кошику
          </p>
        </div>
      </section>

      {/* Cart Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <Card key={item.id}>
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      {/* Book Image */}
                      <Link href={`/books/${item.id}`} className="flex-shrink-0">
                        <div className="w-24 h-36 rounded-md overflow-hidden bg-muted">
                          <img
                            src={item.image || "/placeholder.svg"}
                            alt={item.title}
                            className="object-cover w-full h-full"
                          />
                        </div>
                      </Link>

                      {/* Book Info */}
                      <div className="flex-1 min-w-0">
                        <Link href={`/books/${item.id}`}>
                          <h3 className="font-semibold text-lg mb-1 hover:text-primary transition-colors">
                            {item.title}
                          </h3>
                        </Link>
                        <p className="text-sm text-muted-foreground mb-3">{item.author}</p>
                        <p className="text-xl font-bold">{item.price} грн</p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex flex-col items-end gap-4">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeFromCart(item.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                          <span className="sr-only">Видалити</span>
                        </Button>

                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <Input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.id, Number.parseInt(e.target.value) || 1)}
                            className="w-16 text-center"
                            min="1"
                          />
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>

                        <p className="text-lg font-semibold">{item.price * item.quantity} грн</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-6">Підсумок замовлення</h2>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Товари ({totalItems})</span>
                      <span className="font-medium">{totalPrice} грн</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Доставка</span>
                      <span className="font-medium">{deliveryFee === 0 ? "Безкоштовно" : `${deliveryFee} грн`}</span>
                    </div>
                    {totalPrice < 500 && (
                      <p className="text-sm text-muted-foreground">
                        Додайте товарів на {500 - totalPrice} грн для безкоштовної доставки
                      </p>
                    )}
                  </div>

                  <Separator className="my-6" />

                  <div className="flex justify-between mb-6">
                    <span className="text-xl font-bold">Всього</span>
                    <span className="text-xl font-bold">{finalTotal} грн</span>
                  </div>

                  <Button size="lg" className="w-full mb-3" asChild>
                    <Link href="/checkout">Оформити замовлення</Link>
                  </Button>
                  <Button size="lg" variant="outline" className="w-full bg-transparent" asChild>
                    <Link href="/catalog">Продовжити покупки</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
