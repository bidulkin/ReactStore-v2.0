"use client"

import { use } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Star, BookOpen, Calendar, Building2, Languages, Hash, Heart } from "lucide-react"
import Link from "next/link"
import { booksData } from "@/lib/books-data"
import { notFound, useRouter } from "next/navigation"
import { useCart } from "@/lib/cart-context"
import { useWishlist } from "@/lib/wishlist-context"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

export default function BookDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const { addToCart } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()
  const { toast } = useToast()

  const book = booksData.find((b) => b.id === Number.parseInt(id))

  if (!book) {
    notFound()
  }

  const relatedBooks = booksData.filter((b) => b.category === book.category && b.id !== book.id).slice(0, 3)

  const handleAddToCart = () => {
    addToCart(book)
    toast({
      title: "Додано до кошика",
      description: `${book.title} додано до вашого кошика`,
    })
  }

  const handleBuyNow = () => {
    addToCart(book)
    router.push("/cart")
  }

  const inWishlist = isInWishlist(book.id)

  const handleToggleWishlist = () => {
    toggleWishlist(book)
    toast({
      title: inWishlist ? "Видалено з бажаного" : "Додано у бажане",
      description: inWishlist
        ? `${book.title} видалено зі списку бажаного`
        : `${book.title} додано до вашого списку бажань`,
    })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <section className="border-b bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">
              Головна
            </Link>
            <span>/</span>
            <Link href="/catalog" className="hover:text-primary transition-colors">
              Каталог
            </Link>
            <span>/</span>
            <span className="text-foreground">{book.title}</span>
          </div>
        </div>
      </section>

      {/* Book Details */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Book Image */}
            <div>
              <div className="aspect-[2/3] relative overflow-hidden rounded-lg bg-muted sticky top-24">
                <img
                  src={book.image || "/placeholder.svg"}
                  alt={book.title}
                  className="object-cover w-full h-full"
                />
                {!book.inStock && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <span className="text-white font-semibold text-xl">Немає в наявності</span>
                  </div>
                )}
              </div>
            </div>

            {/* Book Info */}
            <div>
              <Badge className="mb-4">{book.category}</Badge>
              <h1 className="text-4xl font-bold mb-4">{book.title}</h1>
              <p className="text-xl text-muted-foreground mb-6">Автор: {book.author}</p>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="text-lg font-semibold">{book.rating}</span>
                  <span className="text-muted-foreground">(124 відгуки)</span>
                </div>
              </div>

              <div className="flex items-baseline gap-4 mb-8">
                <span className="text-4xl font-bold">{book.price} грн</span>
                {book.inStock ? (
                  <Badge variant="outline" className="text-green-600 border-green-600">
                    В наявності
                  </Badge>
                ) : (
                  <Badge variant="outline" className="text-red-600 border-red-600">
                    Немає в наявності
                  </Badge>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mb-4">
                <Button size="lg" className="flex-1 gap-2" disabled={!book.inStock} onClick={handleAddToCart}>
                  <ShoppingCart className="h-5 w-5" />
                  Додати до кошика
                </Button>
                <Button size="lg" variant="outline" disabled={!book.inStock} onClick={handleBuyNow}>
                  Купити зараз
                </Button>
              </div>
              <Button
                size="lg"
                variant="outline"
                className="w-full gap-2 mb-8 bg-transparent"
                onClick={handleToggleWishlist}
                aria-pressed={inWishlist}
              >
                <Heart className={cn("h-5 w-5 transition-colors", inWishlist && "fill-primary text-primary")} />
                {inWishlist ? "У бажаному" : "Додати у бажане"}
              </Button>

              <Separator className="my-8" />

              <div>
                <h2 className="text-2xl font-bold mb-4">Опис</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">{book.description}</p>
              </div>

              <Separator className="my-8" />

              <div>
                <h2 className="text-2xl font-bold mb-4">Характеристики</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <BookOpen className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="font-medium">Кількість сторінок</p>
                      <p className="text-muted-foreground">{book.pages}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Building2 className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="font-medium">Видавництво</p>
                      <p className="text-muted-foreground">{book.publisher}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="font-medium">Рік видання</p>
                      <p className="text-muted-foreground">{book.year}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Languages className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="font-medium">Мова</p>
                      <p className="text-muted-foreground">{book.language}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Hash className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="font-medium">ISBN</p>
                      <p className="text-muted-foreground">{book.isbn}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Books */}
      {relatedBooks.length > 0 && (
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8">Схожі книги</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedBooks.map((relatedBook) => (
                <Card key={relatedBook.id}>
                  <CardContent className="pt-6">
                    <Link href={`/books/${relatedBook.id}`}>
                      <div className="aspect-[2/3] relative mb-4 overflow-hidden rounded-md bg-muted hover:opacity-90 transition-opacity">
                        <img
                          src={relatedBook.image || "/placeholder.svg"}
                          alt={relatedBook.title}
                          className="object-cover w-full h-full"
                        />
                      </div>
                    </Link>
                    <h3 className="font-semibold mb-1">
                      <Link href={`/books/${relatedBook.id}`} className="hover:text-primary transition-colors">
                        {relatedBook.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">{relatedBook.author}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold">{relatedBook.price} грн</span>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm">{relatedBook.rating}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
