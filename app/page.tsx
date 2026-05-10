"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, ShoppingCart, Star, Truck, Shield, HeadphonesIcon, Mail } from "lucide-react"
import Link from "next/link"
import { booksData } from "@/lib/books-data"
import { useCart } from "@/lib/cart-context"
import { useToast } from "@/hooks/use-toast"
import { useState } from "react"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"

export default function Home() {
  const { addToCart } = useCart()
  const { toast } = useToast()
  const [email, setEmail] = useState("")

  const featuredBooks = booksData.slice(0, 10)

  const handleAddToCart = (book: (typeof booksData)[0]) => {
    addToCart(book)
    toast({
      title: "Додано до кошика",
      description: `${book.title} додано до вашого кошика`,
    })
  }

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    toast({
      title: "Дякуємо за підписку!",
      description: `Ми надішлемо новини на ${email}`,
    })
    setEmail("")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-muted/50 to-background py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
            <BookOpen className="h-16 w-16 text-primary mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Ваш онлайн-магазин технічних книг</h2>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Добірка книг з веб-розробки, React, Next.js та сучасних практик
            </p>
            <div className="flex gap-4">
              <Button size="lg" className="gap-2" asChild>
                <Link href="/catalog">
                  <ShoppingCart className="h-5 w-5" />
                  Переглянути каталог
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/about">Дізнатись більше</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Books */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-3xl font-bold">Рекомендовані книги</h3>
            <Button variant="outline" asChild>
              <Link href="/catalog">Всі книги</Link>
            </Button>
          </div>
          <div className="relative">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="px-12"
            >
              <CarouselContent>
                {featuredBooks.map((book) => (
                  <CarouselItem key={book.id} className="basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                    <Card className="flex flex-col h-full transition-transform duration-200 hover:scale-[1.01]">
                      <CardHeader>
                        <Link href={`/books/${book.id}`}>
                          <div className="aspect-[2/3] relative mb-4 overflow-hidden rounded-md bg-muted">
                            <img
                              src={book.image || "/placeholder.svg"}
                              alt={book.title}
                              className="object-cover w-full h-full"
                              loading="lazy"
                            />
                          </div>
                        </Link>
                        <CardTitle className="text-xl">
                          <Link href={`/books/${book.id}`} className="hover:text-primary transition-colors">
                            {book.title}
                          </Link>
                        </CardTitle>
                        <CardDescription>{book.author}</CardDescription>
                      </CardHeader>
                      <CardContent className="flex-1">
                        <div className="flex items-center gap-1 mb-2">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-medium">{book.rating}</span>
                        </div>
                        <p className="text-2xl font-bold">{book.price} грн</p>
                      </CardContent>
                      <CardFooter>
                        <Button className="w-full gap-2" onClick={() => handleAddToCart(book)}>
                          <ShoppingCart className="h-4 w-4" />
                          Додати до кошика
                        </Button>
                      </CardFooter>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="-left-1" />
              <CarouselNext className="-right-1" />
            </Carousel>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12">Чому обирають нас</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground mb-4">
                <Truck className="h-8 w-8" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Швидка доставка</h4>
              <p className="text-muted-foreground">
                Безкоштовна доставка при замовленні від 500 грн. Доставка по всій Україні.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground mb-4">
                <Shield className="h-8 w-8" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Гарантія якості</h4>
              <p className="text-muted-foreground">Тільки оригінальні книги від перевірених видавництв та авторів.</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground mb-4">
                <HeadphonesIcon className="h-8 w-8" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Підтримка 24/7</h4>
              <p className="text-muted-foreground">Наша команда завжди готова допомогти вам з будь-яких питань.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Newsletter */}
      <section className="py-16">
        <div className="container mx-auto px-4">
        <div className="bg-muted/50 border border-border rounded-lg p-8 md:p-12 text-center">
            <Mail className="h-10 w-10 mx-auto mb-4 opacity-90" />
            <h3 className="text-3xl font-bold mb-3">Підпишіться на розсилку</h3>
            <p className="text-lg mb-8 opacity-90">Отримуйте новини про нові книги та спеціальні пропозиції</p>
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto bg-background/10 backdrop-blur p-2 rounded-lg ring-2 ring-primary-foreground/30 focus-within:ring-primary-foreground/70 transition-shadow"
            >
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground pointer-events-none" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Ваш email"
                  aria-label="Ваш email"
                  className="w-full pl-10 pr-4 py-3 rounded-md text-foreground bg-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary-foreground/50"
                />
              </div>
              <Button type="submit" variant="secondary" size="lg" className="font-semibold">
                Підписатись
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}
