"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ShoppingCart, Star, SlidersHorizontal, Heart } from "lucide-react"
import Link from "next/link"
import { booksData, categories } from "@/lib/books-data"
import { useCart } from "@/lib/cart-context"
import { useWishlist } from "@/lib/wishlist-context"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

export default function CatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState("Всі категорії")
  const [sortBy, setSortBy] = useState("popular")
  const { addToCart } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()
  const { toast } = useToast()

  const filteredBooks = booksData.filter(
    (book) => selectedCategory === "Всі категорії" || book.category === selectedCategory,
  )

  const sortedBooks = [...filteredBooks].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "rating":
        return b.rating - a.rating
      case "name":
        return a.title.localeCompare(b.title)
      default:
        return 0
    }
  })

  const handleAddToCart = (book: (typeof booksData)[0]) => {
    addToCart(book)
    toast({
      title: "Додано до кошика",
      description: `${book.title} додано до вашого кошика`,
    })
  }

  const handleToggleWishlist = (book: (typeof booksData)[0]) => {
    const wasIn = isInWishlist(book.id)
    toggleWishlist(book)
    toast({
      title: wasIn ? "Видалено з бажаного" : "Додано у бажане",
      description: wasIn ? `${book.title} видалено зі списку бажаного` : `${book.title} додано до вашого списку бажань`,
    })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-b from-muted/50 to-background py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Каталог книг</h1>
          <p className="text-muted-foreground">Знайдіть ідеальну книгу для вашого навчання</p>
        </div>
      </section>

      {/* Filters and Catalog */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          {/* Filters Bar */}
          <div className="flex flex-col md:flex-row gap-4 mb-8 items-start md:items-center justify-between">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                Знайдено: {sortedBooks.length} {sortedBooks.length === 1 ? "книга" : "книг"}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full sm:w-[200px]">
                  <SelectValue placeholder="Категорія" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full sm:w-[200px]">
                  <SelectValue placeholder="Сортувати" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular">Популярні</SelectItem>
                  <SelectItem value="price-low">Ціна: низька → висока</SelectItem>
                  <SelectItem value="price-high">Ціна: висока → низька</SelectItem>
                  <SelectItem value="rating">Рейтинг</SelectItem>
                  <SelectItem value="name">За назвою</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Books Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedBooks.map((book) => {
              const inWishlist = isInWishlist(book.id)
              return (
                <Card key={book.id} className="flex flex-col transition-transform duration-200 hover:scale-[1.01]">
                  <CardHeader>
                    <Link href={`/books/${book.id}`}>
                      <div className="aspect-[2/3] relative mb-4 overflow-hidden rounded-md bg-muted">
                        <img
                          src={book.image || "/placeholder.svg"}
                          alt={book.title}
                          className="object-cover w-full h-full"
                          loading="lazy"
                        />
                        {!book.inStock && (
                          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                            <span className="text-white font-semibold">Немає в наявності</span>
                          </div>
                        )}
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
                      onClick={() => handleToggleWishlist(book)}
                      aria-pressed={inWishlist}
                    >
                      <Heart
                        className={cn(
                          "h-4 w-4 transition-colors",
                          inWishlist && "fill-primary text-primary",
                        )}
                      />
                      {inWishlist ? "У бажаному" : "Додати у бажане"}
                    </Button>
                  </CardFooter>
                </Card>
              )
            })}
          </div>

          {sortedBooks.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">Книги не знайдено</p>
              <Button
                variant="outline"
                className="mt-4 bg-transparent"
                onClick={() => setSelectedCategory("Всі категорії")}
              >
                Скинути фільтри
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
