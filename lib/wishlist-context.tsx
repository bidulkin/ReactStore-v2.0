"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { Book } from "./books-data"

interface WishlistContextType {
  items: Book[]
  addToWishlist: (book: Book) => void
  removeFromWishlist: (bookId: number) => void
  toggleWishlist: (book: Book) => void
  isInWishlist: (bookId: number) => boolean
  clearWishlist: () => void
  totalItems: number
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined)

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Book[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem("wishlist")
    if (saved) {
      try {
        setItems(JSON.parse(saved))
      } catch {
        setItems([])
      }
    }
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("wishlist", JSON.stringify(items))
    }
  }, [items, isLoaded])

  const addToWishlist = (book: Book) => {
    setItems((current) => {
      if (current.some((item) => item.id === book.id)) return current
      return [...current, book]
    })
  }

  const removeFromWishlist = (bookId: number) => {
    setItems((current) => current.filter((item) => item.id !== bookId))
  }

  const toggleWishlist = (book: Book) => {
    setItems((current) => {
      if (current.some((item) => item.id === book.id)) {
        return current.filter((item) => item.id !== book.id)
      }
      return [...current, book]
    })
  }

  const isInWishlist = (bookId: number) => items.some((item) => item.id === bookId)

  const clearWishlist = () => setItems([])

  const totalItems = items.length

  return (
    <WishlistContext.Provider
      value={{
        items,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isInWishlist,
        clearWishlist,
        totalItems,
      }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (context === undefined) {
    throw new Error("useWishlist must be used within a WishlistProvider")
  }
  return context
}
