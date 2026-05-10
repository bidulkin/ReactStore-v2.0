"use client"

import { useSearchParams } from "next/navigation"
import { useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, Package, Mail, Phone } from "lucide-react"
import Link from "next/link"
import { useOrders } from "@/lib/orders-context"

export default function OrderSuccessClient() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get("id")
  const { orders } = useOrders()

  const order = useMemo(() => (orderId ? orders.find((o) => o.id === orderId) : undefined), [orderId, orders])

  const displayOrderId = order?.id ?? orderId ?? "—"

  return (
    <div className="min-h-screen bg-background">
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 text-green-600 mb-6">
              <CheckCircle2 className="h-12 w-12" />
            </div>
            <h1 className="text-4xl font-bold mb-4">Замовлення оформлено!</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Дякуємо за покупку. Ваше замовлення успішно прийнято і буде оброблено найближчим часом.
            </p>

            <Card className="mb-8">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Номер замовлення</p>
                    <p className="text-2xl font-bold break-all">{displayOrderId}</p>
                  </div>

                  {order && (
                    <div className="pt-4 border-t text-left space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Сума товарів</span>
                        <span className="font-medium">{order.subtotal} грн</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Доставка</span>
                        <span className="font-medium">{order.deliveryFee === 0 ? "Безкоштовно" : `${order.deliveryFee} грн`}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t">
                        <span className="font-semibold">Всього</span>
                        <span className="font-bold">{order.total} грн</span>
                      </div>
                    </div>
                  )}

                  <div className="grid md:grid-cols-2 gap-4 pt-4">
                    <div className="flex items-start gap-3">
                      <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div className="text-left">
                        <p className="font-medium text-sm">Підтвердження на email</p>
                        <p className="text-sm text-muted-foreground">Ми надіслали деталі замовлення на вашу пошту</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Package className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div className="text-left">
                        <p className="font-medium text-sm">Відстеження доставки</p>
                        <p className="text-sm text-muted-foreground">Трек-номер буде надіслано протягом 24 годин</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/catalog">Продовжити покупки</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/account?tab=orders">Мої замовлення</Link>
              </Button>
            </div>

            <div className="mt-12 pt-8 border-t">
              <h2 className="text-xl font-semibold mb-4">Потрібна допомога?</h2>
              <div className="flex flex-col sm:flex-row gap-4 justify-center text-sm">
                <a href="tel:+380441234567" className="flex items-center gap-2 text-muted-foreground hover:text-primary">
                  <Phone className="h-4 w-4" />
                  +380 (44) 123-45-67
                </a>
                <a href="mailto:support@reactstore.ua" className="flex items-center gap-2 text-muted-foreground hover:text-primary">
                  <Mail className="h-4 w-4" />
                  support@reactstore.ua
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

