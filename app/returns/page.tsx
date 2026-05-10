import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RotateCcw, CheckCircle2, XCircle, Mail, Package, FileText, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function ReturnsPage() {
  const canReturn = [
    "Книга у первісному стані без слідів використання",
    "Збережена оригінальна обкладинка та упаковка",
    "Не пройшло більше 14 днів з моменту отримання",
    "Ви маєте чек або номер замовлення",
  ]

  const cannotReturn = [
    "Книга з пошкодженими сторінками або обкладинкою",
    "Книга має сліди читання (загнуті кутики, плями)",
    "Минуло більше 14 днів з моменту отримання",
    "Книга з персоналізацією або підписом автора",
  ]

  const steps = [
    {
      icon: Mail,
      title: "Зв'яжіться з нами",
      desc: "Напишіть на returns@reactstore.ua або через форму на сторінці контактів. Вкажіть номер замовлення та причину повернення.",
    },
    {
      icon: FileText,
      title: "Заповніть заяву",
      desc: "Ми надішлемо вам форму повернення. Заповніть її та додайте фото книги.",
    },
    {
      icon: Package,
      title: "Відправте книгу",
      desc: "Відправте книгу Новою Поштою на нашу адресу. Витрати на повернення компенсуються при отриманні.",
    },
    {
      icon: RotateCcw,
      title: "Отримайте кошти",
      desc: "Після перевірки книги ми повернемо вам кошти протягом 3-5 робочих днів на ту ж карту.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-gradient-to-b from-muted/50 to-background py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
              <RotateCcw className="h-8 w-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Повернення товару</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Ви можете повернути товар протягом 14 днів з моменту отримання згідно із Законом України «Про захист прав
              споживачів»
            </p>
          </div>
        </div>
      </section>

      {/* Conditions */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <CardTitle>Можна повернути</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {canReturn.map((item, idx) => (
                    <li key={idx} className="flex gap-2 text-sm">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-destructive/10 text-destructive flex items-center justify-center">
                    <XCircle className="h-5 w-5" />
                  </div>
                  <CardTitle>Не підлягає поверненню</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {cannotReturn.map((item, idx) => (
                    <li key={idx} className="flex gap-2 text-sm">
                      <XCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold mb-3">Як повернути товар</h2>
              <p className="text-muted-foreground">Процедура повернення займає всього 4 кроки</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {steps.map((step, idx) => (
                <Card key={idx}>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                        {idx + 1}
                      </div>
                      <step.icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Notice */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Card className="max-w-3xl mx-auto border-primary/20 bg-primary/5">
            <CardContent className="pt-6">
              <div className="flex gap-4">
                <AlertCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <CardTitle className="text-lg mb-2">Важлива інформація</CardTitle>
                  <CardDescription className="leading-relaxed">
                    Якщо ви отримали бракований товар або не той, що замовляли, ми повернемо повну вартість, включаючи
                    доставку. У такому випадку зв'яжіться з нами протягом 48 годин після отримання.
                  </CardDescription>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-3">Маєте запитання щодо повернення?</h2>
            <p className="text-muted-foreground mb-6">Наша команда підтримки готова допомогти</p>
            <div className="flex gap-3 justify-center flex-wrap">
              <Button asChild size="lg">
                <Link href="/contact">Зв'язатись з нами</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/faq">Часті питання</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
