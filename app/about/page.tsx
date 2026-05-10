import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Users, Award, Target } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-muted/50 to-background py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Про наш магазин</h1>
            <p className="text-xl text-muted-foreground text-pretty">
              Ми — команда, яка збирає хороші технічні книги та допомагає обрати саме те, що підсилить ваші навички.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Наша історія</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                React Store з’явився у 2025 році як невеликий проєкт для своїх: хотілося мати місце, де легко знайти
                актуальну технічну літературу без довгих пошуків.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                З часом ми зібрали каталог під різні задачі — від старту у фронтенді до тем на кшталт тестування,
                архітектури та баз даних.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Ми постійно оновлюємо добірку й додаємо нові видання, щоб у каталозі залишалося тільки корисне та
                сучасне.
              </p>
            </div>
            <div className="relative aspect-square rounded-lg overflow-hidden bg-muted">
              <img src="/modern-bookstore-with-tech-books.jpg" alt="Наш магазин" className="object-cover w-full h-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Наші цінності</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground mb-4">
                  <BookOpen className="h-6 w-6" />
                </div>
                <h3 className="font-semibold mb-2">Якість</h3>
                <p className="text-sm text-muted-foreground">Тільки перевірені видавництва та автори</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground mb-4">
                  <Users className="h-6 w-6" />
                </div>
                <h3 className="font-semibold mb-2">Клієнти</h3>
                <p className="text-sm text-muted-foreground">Ваше задоволення - наш пріоритет</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground mb-4">
                  <Award className="h-6 w-6" />
                </div>
                <h3 className="font-semibold mb-2">Досконалість</h3>
                <p className="text-sm text-muted-foreground">Прагнемо до найкращого сервісу</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground mb-4">
                  <Target className="h-6 w-6" />
                </div>
                <h3 className="font-semibold mb-2">Інновації</h3>
                <p className="text-sm text-muted-foreground">Використовуємо сучасні технології</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Наша команда</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="aspect-square rounded-full overflow-hidden bg-muted mb-4 mx-auto max-w-[200px]">
                <img src="/team/olena-kovalenko.jpg" alt="Олена Коваленко" className="object-cover w-full h-full" />
              </div>
              <h3 className="font-semibold text-lg">Олена Коваленко</h3>
              <p className="text-muted-foreground">Засновниця та CEO</p>
            </div>
            <div className="text-center">
              <div className="aspect-square rounded-full overflow-hidden bg-muted mb-4 mx-auto max-w-[200px]">
                <img src="/professional-man-portrait.png" alt="Андрій Петренко" className="object-cover w-full h-full" />
              </div>
              <h3 className="font-semibold text-lg">Андрій Петренко</h3>
              <p className="text-muted-foreground">Технічний директор</p>
            </div>
            <div className="text-center">
              <div className="aspect-square rounded-full overflow-hidden bg-muted mb-4 mx-auto max-w-[200px]">
                <img src="/professional-woman-smiling-portrait.png" alt="Марія Шевченко" className="object-cover w-full h-full" />
              </div>
              <h3 className="font-semibold text-lg">Марія Шевченко</h3>
              <p className="text-muted-foreground">Менеджер з продажу</p>
            </div>
            <div className="text-center">
              <div className="aspect-square rounded-full overflow-hidden bg-muted mb-4 mx-auto max-w-[200px]">
                <img
                  src="/team/hr-manager.jpg"
                  alt="Ігор Мельник"
                  className="object-cover w-full h-full object-[center_20%]"
                />
              </div>
              <h3 className="font-semibold text-lg">Ігор Мельник</h3>
              <p className="text-muted-foreground">HR-менеджер</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Готові почати?</h2>
            <p className="text-muted-foreground mb-6">
              Переглядайте наш каталог та знаходьте книги, які допоможуть вам розвиватися
            </p>
            <div className="flex gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/catalog">Переглянути каталог</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/contact">Зв'язатись з нами</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
