"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart, ShoppingCart, Star, Trash2 } from "lucide-react"
import Link from "next/link"
import { useWishlist } from "@/lib/wishlist-context"
import { useCart } from "@/lib/cart-context"
import { useToast } from "@/hooks/use-toast"

export default function WishlistPage() {
  const { items, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()
  const { toast } = useToast()

  const handleAddToCart = (book: (typeof items)[0]) => {
    addToCart(book)
    toast({
      title: "Додано до кошика",
      description: `${book.title} додано до вашого кошика`,
    })
  }

  const handleRemove = (book: (typeof items)[0]) => {
    removeFromWishlist(book.id)
    toast({
      title: "Видалено з бажаного",
      description: `${book.title} видалено зі списку бажаного`,
    })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-b from-muted/50 to-background py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-2">
            <Heart className="h-7 w-7 text-primary fill-primary" />
            <h1 className="text-4xl font-bold">Список бажаного</h1>
          </div>
          <p className="text-muted-foreground">
            {items.length > 0
              ? `Книг у списку: ${items.length}`
              : "Додавайте улюблені книги, щоб не загубити їх"}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {items.length === 0 ? (
            <div className="text-center py-16 max-w-md mx-auto">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-muted mb-6">
                <Heart className="h-10 w-10 text-muted-foreground" />
              </div>
              <h2 className="text-2xl font-bold mb-3">Ваш список бажаного порожній</h2>
              <p className="text-muted-foreground mb-6">
                Переглядайте каталог та додавайте книги у бажане кнопкою «Додати у бажане»
              </p>
              <Button asChild size="lg">
                <Link href="/catalog">Перейти до каталогу</Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {items.map((book) => (
                <Card key={book.id} className="flex flex-col">
                  <CardHeader>
                    <Link href={`/books/${book.id}`}>
                      <div className="aspect-[2/3] relative mb-4 overflow-hidden rounded-md bg-muted hover:opacity-90 transition-opacity">
                        <img
                          src={book.image || "/placeholder.svg"}
                          alt={book.title}
                          className="object-cover w-full h-full"
                        />
                      </div>
                    </Link>
                    <div className="inline-block px-2 py-1 bg-primary/10 text-primary text-xs rounded mb-2 w-fit">
                      {book.category}
                    </div>
                    <CardTitle className="text-lg">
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
                  <CardFooter className="flex flex-col gap-2">
                    <Button
                      className="w-full gap-2"
                      disabled={!book.inStock}
                      onClick={() => handleAddToCart(book)}
                    >
                      <ShoppingCart className="h-4 w-4" />
                      {book.inStock ? "Додати до кошика" : "Немає в наявності"}
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full gap-2 bg-transparent"
                      onClick={() => handleRemove(book)}
                    >
                      <Trash2 className="h-4 w-4" />
                      Видалити
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
