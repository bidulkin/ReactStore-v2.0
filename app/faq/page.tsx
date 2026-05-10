import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { HelpCircle, MessageSquare } from "lucide-react"
import Link from "next/link"

const faqs = [
  {
    q: "Як оформити замовлення на сайті React Store?",
    a: "Оберіть книгу в каталозі, натисніть «Додати до кошика», перейдіть до кошика та натисніть «Оформити замовлення». Заповніть дані доставки і оплати, після чого ми відправимо вам підтвердження на email.",
  },
  {
    q: "Які способи оплати ви приймаєте?",
    a: "Ми приймаємо оплату банківською карткою (Visa, Mastercard), оплату через Apple Pay та Google Pay, банківський переказ, а також накладений платіж при отриманні в Новій Пошті.",
  },
  {
    q: "Скільки часу триває доставка?",
    a: "Доставка по Україні Новою Поштою займає 1-3 робочі дні. Кур'єрська доставка по Києву — наступного дня. Самовивіз доступний у день оформлення замовлення.",
  },
  {
    q: "Чи можу я повернути книгу, якщо вона мені не сподобалась?",
    a: "Так, ви можете повернути книгу протягом 14 днів з дня отримання, якщо вона у первісному стані без слідів використання. Детальніше — на сторінці «Повернення товару».",
  },
  {
    q: "Чи є у вас електронні книги?",
    a: "Наразі ми спеціалізуємося на друкованих виданнях. Ми працюємо над додаванням електронних версій — слідкуйте за оновленнями у нашій розсилці.",
  },
  {
    q: "Чи надаєте ви знижки оптовим покупцям?",
    a: "Так, при замовленні від 10 примірників діє знижка 10%, від 25 примірників — 15%. Для оптових замовлень зв'яжіться з нами через сторінку контактів.",
  },
  {
    q: "Як відстежити моє замовлення?",
    a: "Після відправки замовлення ви отримаєте email з номером ТТН Нової Пошти. Також статус замовлення можна перевірити у розділі «Мій акаунт» → «Замовлення».",
  },
  {
    q: "Книги нові чи вживані?",
    a: "Усі книги в нашому магазині — нові, від офіційних видавництв. Ми гарантуємо якість і автентичність кожного видання.",
  },
  {
    q: "Чи доставляєте ви за кордон?",
    a: "Наразі ми здійснюємо доставку лише в межах України. Міжнародна доставка планується найближчим часом.",
  },
  {
    q: "Чи можу я зарезервувати книгу, якої немає в наявності?",
    a: "Так, ви можете залишити запит на сторінці книги, і ми повідомимо вас email-ом, як тільки книга з'явиться в наявності.",
  },
]

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-gradient-to-b from-muted/50 to-background py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
              <HelpCircle className="h-8 w-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Часті питання</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Відповіді на найпоширеніші запитання про React Store, замовлення, доставку та оплату
            </p>
          </div>
        </div>
      </section>

      {/* FAQ List */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, idx) => (
                <AccordionItem key={idx} value={`item-${idx}`}>
                  <AccordionTrigger className="text-left text-base font-semibold">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Still have questions */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto">
            <CardContent className="pt-8 pb-8 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground mb-4">
                <MessageSquare className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-bold mb-3">Не знайшли відповідь?</h2>
              <p className="text-muted-foreground mb-6">
                Зв'яжіться з нашою службою підтримки — ми відповімо протягом робочого дня
              </p>
              <Button asChild size="lg">
                <Link href="/contact">Написати нам</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
