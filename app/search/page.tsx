"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Star, SearchIcon, X } from "lucide-react"
import Link from "next/link"
import { booksData } from "@/lib/books-data"
import { useCart } from "@/lib/cart-context"
import { useToast } from "@/hooks/use-toast"
import { useSearchParams } from "next/navigation"

export default function SearchPage() {
  const searchParams = useSearchParams()
  const initialQuery = searchParams.get("q") || ""
  const [searchQuery, setSearchQuery] = useState(initialQuery)
  const [debouncedQuery, setDebouncedQuery] = useState(initialQuery)
  const { addToCart } = useCart()
  const { toast } = useToast()

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery)
    }, 300)

    return () => clearTimeout(timer)
  }, [searchQuery])

  const searchResults = booksData.filter((book) => {
    const query = debouncedQuery.toLowerCase()
    return (
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query) ||
      book.category.toLowerCase().includes(query) ||
      book.description.toLowerCase().includes(query)
    )
  })

  const handleAddToCart = (book: (typeof booksData)[0]) => {
    addToCart(book)
    toast({
      title: "Додано до кошика",
      description: `${book.title} додано до вашого кошика`,
    })
  }

  const clearSearch = () => {
    setSearchQuery("")
    setDebouncedQuery("")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Search Header */}
      <section className="bg-gradient-to-b from-muted/50 to-background py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-6">Пошук книг</h1>
          <div className="max-w-2xl">
            <div className="relative">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Шукайте за назвою, автором або категорією..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-10 h-12 text-lg"
                autoFocus
              />
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Search Results */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {debouncedQuery ? (
            <>
              <div className="mb-8">
                <p className="text-muted-foreground">
                  Знайдено {searchResults.length} {searchResults.length === 1 ? "результат" : "результатів"} для "
                  <span className="font-semibold text-foreground">{debouncedQuery}</span>"
                </p>
              </div>

              {searchResults.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {searchResults.map((book) => (
                    <Card key={book.id} className="flex flex-col">
                      <CardHeader>
                        <Link href={`/books/${book.id}`}>
                          <div className="aspect-[2/3] relative mb-4 overflow-hidden rounded-md bg-muted hover:opacity-90 transition-opacity">
                            <img
                              src={book.image || "/placeholder.svg"}
                              alt={book.title}
                              className="object-cover w-full h-full"
                            />
                            {!book.inStock && (
                              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                                <span className="text-white font-semibold">Немає в наявності</span>
                              </div>
                            )}
                          </div>
                        </Link>
                        <Badge className="mb-2 w-fit">{book.category}</Badge>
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
                      <CardFooter>
                        <Button className="w-full gap-2" disabled={!book.inStock} onClick={() => handleAddToCart(book)}>
                          <ShoppingCart className="h-4 w-4" />
                          {book.inStock ? "Додати до кошика" : "Немає в наявності"}
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <SearchIcon className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
                  <h2 className="text-2xl font-bold mb-4">Нічого не знайдено</h2>
                  <p className="text-muted-foreground mb-8">
                    Спробуйте змінити пошуковий запит або переглянути наш каталог
                  </p>
                  <div className="flex gap-4 justify-center">
                    <Button onClick={clearSearch} variant="outline">
                      Очистити пошук
                    </Button>
                    <Button asChild>
                      <Link href="/catalog">Переглянути каталог</Link>
                    </Button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-16">
              <SearchIcon className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
              <h2 className="text-2xl font-bold mb-4">Почніть пошук</h2>
              <p className="text-muted-foreground mb-8">Введіть назву книги, автора або категорію</p>
              <div className="flex flex-wrap gap-2 justify-center">
                <Badge
                  variant="outline"
                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                  onClick={() => setSearchQuery("React")}
                >
                  React
                </Badge>
                <Badge
                  variant="outline"
                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                  onClick={() => setSearchQuery("JavaScript")}
                >
                  JavaScript
                </Badge>
                <Badge
                  variant="outline"
                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                  onClick={() => setSearchQuery("TypeScript")}
                >
                  TypeScript
                </Badge>
                <Badge
                  variant="outline"
                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                  onClick={() => setSearchQuery("Next.js")}
                >
                  Next.js
                </Badge>
                <Badge
                  variant="outline"
                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                  onClick={() => setSearchQuery("CSS")}
                >
                  CSS
                </Badge>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
