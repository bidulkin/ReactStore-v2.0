import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Truck, MapPin, Store, CreditCard, Banknote, Wallet, Package, Clock } from "lucide-react"
import Link from "next/link"

export default function DeliveryPage() {
  const deliveryOptions = [
    {
      icon: Truck,
      title: "Нова Пошта (відділення)",
      time: "1-3 робочі дні",
      price: "Від 60 грн",
      desc: "Доставка у будь-яке відділення Нової Пошти по всій Україні. Безкоштовно при замовленні від 500 грн.",
    },
    {
      icon: Package,
      title: "Нова Пошта (кур'єр)",
      time: "1-3 робочі дні",
      price: "Від 90 грн",
      desc: "Кур'єр доставить замовлення безпосередньо за вашою адресою у зручний час.",
    },
    {
      icon: MapPin,
      title: "Кур'єр по Києву",
      time: "Наступного дня",
      price: "100 грн",
      desc: "Швидка кур'єрська доставка в межах Києва. Можливо обрати зручний інтервал часу.",
    },
    {
      icon: Store,
      title: "Самовивіз",
      time: "У день замовлення",
      price: "Безкоштовно",
      desc: "Заберіть замовлення з нашого магазину на вул. Хрещатик, 1, Київ.",
    },
  ]

  const paymentOptions = [
    {
      icon: CreditCard,
      title: "Банківська картка",
      desc: "Visa, Mastercard. Безпечна оплата онлайн через захищений шлюз.",
    },
    {
      icon: Banknote,
      title: "Накладений платіж",
      desc: "Оплата при отриманні у відділенні Нової Пошти. Комісія сервісу — 2% + 20 грн.",
    },
    {
      icon: CreditCard,
      title: "Банківський переказ",
      desc: "Оплата за реквізитами для юридичних осіб. Виставляємо рахунок-фактуру.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-gradient-to-b from-muted/50 to-background py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
              <Truck className="h-8 w-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Доставка та оплата</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Обирайте зручний спосіб доставки та оплати. Безкоштовна доставка при замовленні від 500 грн
            </p>
          </div>
        </div>
      </section>

      {/* Delivery Options */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <Truck className="h-6 w-6 text-primary" />
              <h2 className="text-3xl font-bold">Способи доставки</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {deliveryOptions.map((option, idx) => (
                <Card key={idx}>
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                        <option.icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-1">{option.title}</CardTitle>
                        <div className="flex items-center gap-3 text-sm">
                          <span className="flex items-center gap-1 text-muted-foreground">
                            <Clock className="h-3.5 w-3.5" />
                            {option.time}
                          </span>
                          <span className="font-semibold text-primary">{option.price}</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">{option.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Payment Options */}
      <section className="py-12 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <CreditCard className="h-6 w-6 text-primary" />
              <h2 className="text-3xl font-bold">Способи оплати</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {paymentOptions.map((option, idx) => (
                <Card key={idx}>
                  <CardContent className="pt-6">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                        <option.icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">{option.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{option.desc}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Info Block */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground mb-3">
                  <Package className="h-6 w-6" />
                </div>
                <h3 className="font-semibold mb-2">Якісна упаковка</h3>
                <p className="text-sm text-muted-foreground">
                  Кожна книга упакована у захисну плівку та картон
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground mb-3">
                  <Clock className="h-6 w-6" />
                </div>
                <h3 className="font-semibold mb-2">Швидка обробка</h3>
                <p className="text-sm text-muted-foreground">
                  Замовлення обробляються протягом 2-4 годин у робочий час
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground mb-3">
                  <Truck className="h-6 w-6" />
                </div>
                <h3 className="font-semibold mb-2">Відстеження</h3>
                <p className="text-sm text-muted-foreground">
                  Отримайте номер ТТН на email після відправки замовлення
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-3">Готові до замовлення?</h2>
            <p className="text-muted-foreground mb-6">Переглядайте каталог та обирайте свою наступну книгу</p>
            <Button asChild size="lg">
              <Link href="/catalog">Переглянути каталог</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
