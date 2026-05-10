"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Search, User as UserIcon, Menu, Heart, BookOpen, LogOut, Package, Settings } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useCart } from "@/lib/cart-context"
import { useWishlist } from "@/lib/wishlist-context"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"

export function Header() {
  const { totalItems } = useCart()
  const { totalItems: wishlistItems } = useWishlist()
  const { user, isAuthenticated, logout } = useAuth()
  const { toast } = useToast()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    toast({
      title: "Ви вийшли з акаунту",
      description: "До зустрічі у React Store!",
    })
    router.push("/")
  }

  const initials = user?.name
    ? user.name
        .trim()
        .split(/\s+/)
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : ""

  return (
    <header className="border-b bg-background sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary text-primary-foreground group-hover:bg-primary/90 transition-colors">
              <BookOpen className="h-5 w-5" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                React Store
              </span>
              <span className="text-[10px] text-muted-foreground hidden sm:block">Технічні книги</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
              Головна
            </Link>
            <Link href="/catalog" className="text-sm font-medium hover:text-primary transition-colors">
              Каталог
            </Link>
            <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">
              Про нас
            </Link>
            <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">
              Контакти
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" asChild className="hidden md:inline-flex">
              <Link href="/search">
                <Search className="h-5 w-5" />
                <span className="sr-only">Пошук</span>
              </Link>
            </Button>
            <Button variant="ghost" size="icon" className="relative hidden md:inline-flex" asChild>
              <Link href="/wishlist">
                <Heart className="h-5 w-5" />
                {wishlistItems > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                    {wishlistItems}
                  </span>
                )}
                <span className="sr-only">Бажане</span>
              </Link>
            </Button>

            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative" aria-label="Меню акаунту">
                    <span className="flex items-center justify-center h-7 w-7 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                      {initials || <UserIcon className="h-4 w-4" />}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel className="flex flex-col gap-0.5">
                    <span className="text-sm font-semibold">{user?.name}</span>
                    <span className="text-xs font-normal text-muted-foreground truncate">{user?.email}</span>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/account" className="cursor-pointer">
                      <UserIcon className="h-4 w-4 mr-2" />
                      Мій акаунт
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/account?tab=orders" className="cursor-pointer">
                      <Package className="h-4 w-4 mr-2" />
                      Замовлення
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/wishlist" className="cursor-pointer">
                      <Heart className="h-4 w-4 mr-2" />
                      Бажане
                      {wishlistItems > 0 && (
                        <span className="ml-auto text-xs text-muted-foreground">{wishlistItems}</span>
                      )}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/account?tab=settings" className="cursor-pointer">
                      <Settings className="h-4 w-4 mr-2" />
                      Налаштування
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive focus:text-destructive">
                    <LogOut className="h-4 w-4 mr-2" />
                    Вийти
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button variant="ghost" size="icon" asChild>
                <Link href="/login">
                  <UserIcon className="h-5 w-5" />
                  <span className="sr-only">Вхід</span>
                </Link>
              </Button>
            )}

            <Button variant="ghost" size="icon" className="relative" asChild>
              <Link href="/cart">
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
                <span className="sr-only">Кошик</span>
              </Link>
            </Button>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Меню</span>
                </Button>
              </SheetTrigger>
              <SheetContent>
                <nav className="flex flex-col gap-4 mt-8">
                  {isAuthenticated && user && (
                    <div className="flex items-center gap-3 pb-4 border-b">
                      <span className="flex items-center justify-center h-10 w-10 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                        {initials || <UserIcon className="h-5 w-5" />}
                      </span>
                      <div className="flex flex-col min-w-0">
                        <span className="text-sm font-semibold truncate">{user.name}</span>
                        <span className="text-xs text-muted-foreground truncate">{user.email}</span>
                      </div>
                    </div>
                  )}
                  <Link href="/" className="text-lg font-medium hover:text-primary transition-colors">
                    Головна
                  </Link>
                  <Link href="/catalog" className="text-lg font-medium hover:text-primary transition-colors">
                    Каталог
                  </Link>
                  <Link href="/about" className="text-lg font-medium hover:text-primary transition-colors">
                    Про нас
                  </Link>
                  <Link href="/contact" className="text-lg font-medium hover:text-primary transition-colors">
                    Контакти
                  </Link>
                  <Link href="/wishlist" className="text-lg font-medium hover:text-primary transition-colors">
                    Бажане
                  </Link>
                  <Link href="/search" className="text-lg font-medium hover:text-primary transition-colors">
                    Пошук
                  </Link>
                  {isAuthenticated ? (
                    <>
                      <Link href="/account" className="text-lg font-medium hover:text-primary transition-colors">
                        Мій акаунт
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="text-lg font-medium text-destructive hover:opacity-80 transition-opacity text-left"
                      >
                        Вийти
                      </button>
                    </>
                  ) : (
                    <Link href="/login" className="text-lg font-medium hover:text-primary transition-colors">
                      Вхід
                    </Link>
                  )}
                  <Link href="/faq" className="text-lg font-medium hover:text-primary transition-colors">
                    Часті питання
                  </Link>
                  <Link href="/delivery" className="text-lg font-medium hover:text-primary transition-colors">
                    Доставка та оплата
                  </Link>
                  <Link href="/returns" className="text-lg font-medium hover:text-primary transition-colors">
                    Повернення товару
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
