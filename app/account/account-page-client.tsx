"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  User,
  Package,
  Heart,
  Settings,
  LogOut,
  ShoppingCart,
  X,
  Mail,
  Calendar,
  Lock,
  Bell,
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { useWishlist } from "@/lib/wishlist-context"
import { useCart } from "@/lib/cart-context"
import { useOrders } from "@/lib/orders-context"
import { useToast } from "@/hooks/use-toast"

const VALID_TABS = ["orders", "profile", "favorites", "settings"] as const
type TabValue = (typeof VALID_TABS)[number]

export default function AccountPageClient() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { toast } = useToast()
  const { user, isAuthenticated, isLoaded, logout, updateProfile, changePassword } = useAuth()
  const { items: wishlistItems, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()
  const { orders } = useOrders()

  // Settings tab — password change
  const [showPasswordForm, setShowPasswordForm] = useState(false)
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showCurrent, setShowCurrent] = useState(false)
  const [showNew, setShowNew] = useState(false)
  const [passwordError, setPasswordError] = useState<string | null>(null)

  // Settings tab — notifications
  const [showNotificationsForm, setShowNotificationsForm] = useState(false)
  const [notifNewBooks, setNotifNewBooks] = useState(true)
  const [notifPromotions, setNotifPromotions] = useState(true)
  const [notifOrderUpdates, setNotifOrderUpdates] = useState(true)
  const [notifNewsletter, setNotifNewsletter] = useState(false)

  // Hydrate notification prefs from localStorage per user
  useEffect(() => {
    if (!user) return
    try {
      const raw = localStorage.getItem(`rs_notif_${user.id}`)
      if (raw) {
        const prefs = JSON.parse(raw) as {
          newBooks?: boolean
          promotions?: boolean
          orderUpdates?: boolean
          newsletter?: boolean
        }
        if (typeof prefs.newBooks === "boolean") setNotifNewBooks(prefs.newBooks)
        if (typeof prefs.promotions === "boolean") setNotifPromotions(prefs.promotions)
        if (typeof prefs.orderUpdates === "boolean") setNotifOrderUpdates(prefs.orderUpdates)
        if (typeof prefs.newsletter === "boolean") setNotifNewsletter(prefs.newsletter)
      }
    } catch {
      // ignore
    }
  }, [user])

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setPasswordError(null)
    if (newPassword !== confirmPassword) {
      setPasswordError("Новий пароль і підтвердження не співпадають")
      return
    }
    const result = changePassword(currentPassword, newPassword)
    if (!result.ok) {
      setPasswordError(result.error)
      return
    }
    setCurrentPassword("")
    setNewPassword("")
    setConfirmPassword("")
    setShowPasswordForm(false)
    toast({
      title: "Пароль оновлено",
      description: "Ваш пароль успішно змінено",
    })
  }

  const handleNotificationsSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return
    const prefs = {
      newBooks: notifNewBooks,
      promotions: notifPromotions,
      orderUpdates: notifOrderUpdates,
      newsletter: notifNewsletter,
    }
    try {
      localStorage.setItem(`rs_notif_${user.id}`, JSON.stringify(prefs))
    } catch {
      // ignore
    }
    setShowNotificationsForm(false)
    toast({
      title: "Налаштування збережено",
      description: "Ваші переваги сповіщень оновлено",
    })
  }

  const tabParam = searchParams.get("tab")
  const initialTab: TabValue = (VALID_TABS as readonly string[]).includes(tabParam ?? "") ? (tabParam as TabValue) : "orders"

  const [profileName, setProfileName] = useState("")
  const [profileEmail, setProfileEmail] = useState("")

  useEffect(() => {
    if (user) {
      setProfileName(user.name)
      setProfileEmail(user.email)
    }
  }, [user])

  // Redirect unauthenticated users to login
  useEffect(() => {
    if (isLoaded && !isAuthenticated) {
      router.replace("/login")
    }
  }, [isLoaded, isAuthenticated, router])

  // Loading or about to redirect
  if (!isLoaded || !isAuthenticated || !user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-muted-foreground text-sm">Завантаження...</div>
      </div>
    )
  }

  const handleLogout = () => {
    logout()
    toast({
      title: "Ви вийшли з акаунту",
      description: "До зустрічі у React Store!",
    })
    router.push("/")
  }

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault()
    updateProfile({ name: profileName, email: profileEmail })
    toast({
      title: "Профіль оновлено",
      description: "Зміни збережено успішно",
    })
  }

  const memberSince = new Date(user.createdAt).toLocaleDateString("uk-UA", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-b from-muted/50 to-background py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">Вітаємо, {user.name.split(" ")[0]}!</h1>
              <p className="text-muted-foreground">Керуйте своїм профілем та замовленнями</p>
            </div>
            <Button variant="outline" onClick={handleLogout} className="gap-2 self-start sm:self-auto bg-transparent">
              <LogOut className="h-4 w-4" />
              Вийти
            </Button>
          </div>
        </div>
      </section>

      {/* Account Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Tabs defaultValue={initialTab} className="max-w-6xl mx-auto">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="orders" className="gap-2">
                <Package className="h-4 w-4" />
                <span className="hidden sm:inline">Замовлення</span>
              </TabsTrigger>
              <TabsTrigger value="profile" className="gap-2">
                <User className="h-4 w-4" />
                <span className="hidden sm:inline">Профіль</span>
              </TabsTrigger>
              <TabsTrigger value="favorites" className="gap-2">
                <Heart className="h-4 w-4" />
                <span className="hidden sm:inline">Обране</span>
                {wishlistItems.length > 0 && (
                  <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">
                    {wishlistItems.length}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="settings" className="gap-2">
                <Settings className="h-4 w-4" />
                <span className="hidden sm:inline">Налаштування</span>
              </TabsTrigger>
            </TabsList>

            {/* Orders */}
            <TabsContent value="orders" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Мої замовлення</CardTitle>
                  <CardDescription>Перегляньте історію ваших замовлень</CardDescription>
                </CardHeader>
                <CardContent>
                  {orders.length > 0 ? (
                    <div className="space-y-4">
                      {orders.map((order) => {
                        const orderDate = new Date(order.createdAt).toLocaleDateString("uk-UA", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })
                        const itemsCount = order.items.reduce((sum, i) => sum + i.quantity, 0)
                        return (
                          <div key={order.id} className="border rounded-lg p-4">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                              <div className="min-w-0">
                                <p className="font-semibold break-all">{order.id}</p>
                                <p className="text-sm text-muted-foreground">{orderDate}</p>
                                <p className="text-sm text-muted-foreground">
                                  {itemsCount} {itemsCount === 1 ? "товар" : itemsCount < 5 ? "товари" : "товарів"}
                                </p>
                              </div>
                              <div className="flex items-center gap-4">
                                <div className="text-right">
                                  <Badge variant={order.status === "Доставлено" ? "default" : "secondary"}>
                                    {order.status}
                                  </Badge>
                                  <p className="font-bold mt-2">{order.total} грн</p>
                                </div>
                              </div>
                            </div>

                            {/* Items preview */}
                            <div className="mt-4 pt-4 border-t space-y-2">
                              {order.items.slice(0, 3).map((item) => (
                                <div key={item.id} className="flex items-center gap-3 text-sm">
                                  <div className="relative w-10 h-14 rounded overflow-hidden bg-muted flex-shrink-0">
                                    <Image
                                      src={item.image || "/placeholder.svg"}
                                      alt={item.title}
                                      fill
                                      className="object-cover"
                                      sizes="40px"
                                    />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="font-medium line-clamp-1">{item.title}</p>
                                    <p className="text-xs text-muted-foreground">
                                      {item.quantity} × {item.price} грн
                                    </p>
                                  </div>
                                </div>
                              ))}
                              {order.items.length > 3 && (
                                <p className="text-xs text-muted-foreground">
                                  + ще {order.items.length - 3} {order.items.length - 3 === 1 ? "товар" : "товар(ів)"}
                                </p>
                              )}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground mb-4">У вас поки немає замовлень</p>
                      <Button asChild>
                        <Link href="/catalog">Почати покупки</Link>
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Profile */}
            <TabsContent value="profile">
              <Card>
                <CardHeader>
                  <CardTitle>Профіль користувача</CardTitle>
                  <CardDescription>Керуйте своєю особистою інформацією</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-8">
                    {/* Avatar */}
                    <div className="flex flex-col items-center md:items-start gap-4">
                      <div className="flex items-center justify-center h-24 w-24 rounded-full bg-primary text-primary-foreground text-3xl font-bold">
                        {user.name
                          .trim()
                          .split(/\s+/)
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join("")
                          .toUpperCase() || "U"}
                      </div>
                      <div className="text-center md:text-left space-y-1">
                        <p className="text-sm font-semibold">{user.name}</p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1.5 justify-center md:justify-start">
                          <Mail className="h-3 w-3" />
                          {user.email}
                        </p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1.5 justify-center md:justify-start">
                          <Calendar className="h-3 w-3" />З нами з {memberSince}
                        </p>
                      </div>
                    </div>

                    {/* Profile form */}
                    <form onSubmit={handleProfileSave} className="md:col-span-2 space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="profile-name">Ім&apos;я</Label>
                        <Input id="profile-name" value={profileName} onChange={(e) => setProfileName(e.target.value)} required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="profile-email">Email</Label>
                        <Input
                          id="profile-email"
                          type="email"
                          value={profileEmail}
                          onChange={(e) => setProfileEmail(e.target.value)}
                          required
                        />
                      </div>
                      <Button type="submit">Зберегти зміни</Button>
                    </form>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Favorites */}
            <TabsContent value="favorites">
              <Card>
                <CardHeader>
                  <CardTitle>Обрані книги</CardTitle>
                  <CardDescription>
                    {wishlistItems.length > 0
                      ? `${wishlistItems.length} ${wishlistItems.length === 1 ? "книга" : "книг"} у списку`
                      : "Ваш список бажань"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {wishlistItems.length > 0 ? (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {wishlistItems.map((book) => (
                        <div key={book.id} className="border rounded-lg p-4 flex flex-col gap-3 hover:shadow-md transition-shadow">
                          <div className="flex gap-3">
                            <Link href={`/books/${book.id}`} className="relative w-16 h-24 flex-shrink-0 overflow-hidden rounded bg-muted">
                              <Image src={book.image || "/placeholder.svg"} alt={book.title} fill className="object-cover" sizes="64px" />
                            </Link>
                            <div className="flex-1 min-w-0">
                              <Link href={`/books/${book.id}`} className="text-sm font-semibold line-clamp-2 hover:text-primary transition-colors">
                                {book.title}
                              </Link>
                              <p className="text-xs text-muted-foreground mt-1">{book.author}</p>
                              <p className="text-sm font-bold mt-2">{book.price} грн</p>
                            </div>
                            <button
                              onClick={() => {
                                removeFromWishlist(book.id)
                                toast({
                                  title: "Видалено з бажаного",
                                  description: book.title,
                                })
                              }}
                              className="text-muted-foreground hover:text-destructive transition-colors self-start"
                              aria-label="Видалити"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                          <Button
                            size="sm"
                            className="w-full gap-2"
                            disabled={!book.inStock}
                            onClick={() => {
                              addToCart(book)
                              toast({
                                title: "Додано до кошика",
                                description: book.title,
                              })
                            }}
                          >
                            <ShoppingCart className="h-4 w-4" />
                            {book.inStock ? "До кошика" : "Немає в наявності"}
                          </Button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground mb-4">У вас поки немає обраних книг</p>
                      <Button asChild>
                        <Link href="/catalog">Переглянути каталог</Link>
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Settings */}
            <TabsContent value="settings">
              <Card>
                <CardHeader>
                  <CardTitle>Налаштування</CardTitle>
                  <CardDescription>Керуйте налаштуваннями акаунту</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Notifications */}
                  <div className="border rounded-lg overflow-hidden">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4">
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="flex items-center justify-center h-10 w-10 rounded-md bg-muted flex-shrink-0">
                          <Bell className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium">Сповіщення на email</p>
                          <p className="text-sm text-muted-foreground">Отримуйте новини про нові книги та акції</p>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setShowNotificationsForm((v) => !v)
                          setShowPasswordForm(false)
                        }}
                      >
                        {showNotificationsForm ? "Закрити" : "Налаштувати"}
                      </Button>
                    </div>

                    {showNotificationsForm && (
                      <form onSubmit={handleNotificationsSave} className="border-t bg-muted/30 p-4 space-y-3">
                        <p className="text-sm font-medium mb-2">Оберіть сповіщення, які хочете отримувати:</p>

                        <label className="flex items-start gap-3 p-3 rounded-md border bg-background cursor-pointer hover:bg-muted/50 transition-colors">
                          <input
                            type="checkbox"
                            checked={notifNewBooks}
                            onChange={(e) => setNotifNewBooks(e.target.checked)}
                            className="mt-0.5 h-4 w-4 accent-primary"
                          />
                          <div className="flex-1">
                            <span className="text-sm font-medium block">Нові книги</span>
                            <span className="text-xs text-muted-foreground">Повідомлення про надходження нових технічних книг</span>
                          </div>
                        </label>

                        <label className="flex items-start gap-3 p-3 rounded-md border bg-background cursor-pointer hover:bg-muted/50 transition-colors">
                          <input
                            type="checkbox"
                            checked={notifPromotions}
                            onChange={(e) => setNotifPromotions(e.target.checked)}
                            className="mt-0.5 h-4 w-4 accent-primary"
                          />
                          <div className="flex-1">
                            <span className="text-sm font-medium block">Акції та знижки</span>
                            <span className="text-xs text-muted-foreground">Спеціальні пропозиції та персональні знижки</span>
                          </div>
                        </label>

                        <label className="flex items-start gap-3 p-3 rounded-md border bg-background cursor-pointer hover:bg-muted/50 transition-colors">
                          <input
                            type="checkbox"
                            checked={notifOrderUpdates}
                            onChange={(e) => setNotifOrderUpdates(e.target.checked)}
                            className="mt-0.5 h-4 w-4 accent-primary"
                          />
                          <div className="flex-1">
                            <span className="text-sm font-medium block">Статус замовлень</span>
                            <span className="text-xs text-muted-foreground">Оновлення про обробку та доставку ваших замовлень</span>
                          </div>
                        </label>

                      

                        <div className="flex gap-2 pt-2">
                          <Button type="submit" size="sm" className="gap-2">
                            <CheckCircle2 className="h-4 w-4" />
                            Зберегти налаштування
                          </Button>
                          <Button type="button" variant="ghost" size="sm" onClick={() => setShowNotificationsForm(false)}>
                            Скасувати
                          </Button>
                        </div>
                      </form>
                    )}
                  </div>

                  {/* Password change */}
                  <div className="border rounded-lg overflow-hidden">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4">
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="flex items-center justify-center h-10 w-10 rounded-md bg-muted flex-shrink-0">
                          <Lock className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium">Зміна паролю</p>
                          <p className="text-sm text-muted-foreground">Оновіть пароль для безпеки акаунту</p>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setShowPasswordForm((v) => !v)
                          setShowNotificationsForm(false)
                          setPasswordError(null)
                        }}
                      >
                        {showPasswordForm ? "Закрити" : "Змінити"}
                      </Button>
                    </div>

                    {showPasswordForm && (
                      <form onSubmit={handlePasswordSubmit} className="border-t bg-muted/30 p-4 space-y-4">
                        {passwordError && (
                          <div className="flex items-start gap-2 rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
                            <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                            <span>{passwordError}</span>
                          </div>
                        )}

                        <div className="space-y-2">
                          <Label htmlFor="current-password">Поточний пароль</Label>
                          <div className="relative">
                            <Input
                              id="current-password"
                              type={showCurrent ? "text" : "password"}
                              value={currentPassword}
                              onChange={(e) => setCurrentPassword(e.target.value)}
                              required
                              className="pr-10"
                              autoComplete="current-password"
                            />
                            <button
                              type="button"
                              onClick={() => setShowCurrent((v) => !v)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                              aria-label={showCurrent ? "Сховати пароль" : "Показати пароль"}
                            >
                              {showCurrent ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="new-password">Новий пароль</Label>
                          <div className="relative">
                            <Input
                              id="new-password"
                              type={showNew ? "text" : "password"}
                              value={newPassword}
                              onChange={(e) => setNewPassword(e.target.value)}
                              required
                              minLength={8}
                              placeholder="Мінімум 8 символів"
                              className="pr-10"
                              autoComplete="new-password"
                            />
                            <button
                              type="button"
                              onClick={() => setShowNew((v) => !v)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                              aria-label={showNew ? "Сховати пароль" : "Показати пароль"}
                            >
                              {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="confirm-password">Підтвердіть новий пароль</Label>
                          <Input
                            id="confirm-password"
                            type={showNew ? "text" : "password"}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            minLength={8}
                            autoComplete="new-password"
                          />
                        </div>

                        <div className="flex gap-2 pt-2">
                          <Button type="submit" size="sm" className="gap-2">
                            <CheckCircle2 className="h-4 w-4" />
                            Оновити пароль
                          </Button>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setShowPasswordForm(false)
                              setCurrentPassword("")
                              setNewPassword("")
                              setConfirmPassword("")
                              setPasswordError(null)
                            }}
                          >
                            Скасувати
                          </Button>
                        </div>
                      </form>
                    )}
                  </div>

                  {/* Logout */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border border-destructive/30 rounded-lg bg-destructive/5">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="flex items-center justify-center h-10 w-10 rounded-md bg-destructive/10 flex-shrink-0">
                        <LogOut className="h-5 w-5 text-destructive" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-destructive">Вийти з акаунту</p>
                        <p className="text-sm text-muted-foreground">Завершити поточну сесію</p>
                      </div>
                    </div>
                    <Button variant="destructive" size="sm" onClick={handleLogout} className="gap-2">
                      <LogOut className="h-4 w-4" />
                      Вийти
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  )
}

