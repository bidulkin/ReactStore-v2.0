"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { Mail, Lock, User, Eye, EyeOff, BookOpen, AlertCircle, Phone, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/lib/auth-context"

export default function LoginPage() {
  const router = useRouter()
  const { toast } = useToast()
  const { login, register, isAuthenticated, isLoaded } = useAuth()

  const [showLoginPass, setShowLoginPass] = useState(false)
  const [showSignupPass, setShowSignupPass] = useState(false)
  const [loginError, setLoginError] = useState<string | null>(null)
  const [signupError, setSignupError] = useState<string | null>(null)

  // Phone verification state
  const [phoneNumber, setPhoneNumber] = useState("")
  const [codeSent, setCodeSent] = useState(false)
  const [verificationCode, setVerificationCode] = useState("")
  const [phoneVerified, setPhoneVerified] = useState(false)
  const [sendingCode, setSendingCode] = useState(false)

  // Redirect if already logged in
  useEffect(() => {
    if (isLoaded && isAuthenticated) {
      router.replace("/account")
    }
  }, [isLoaded, isAuthenticated, router])

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoginError(null)
    const form = new FormData(e.currentTarget)
    const email = String(form.get("login-email") || "")
    const password = String(form.get("login-password") || "")
    const result = login(email, password)
    if (!result.ok) {
      setLoginError(result.error)
      return
    }
    toast({
      title: "Вхід виконано",
      description: "Ласкаво просимо до React Store!",
    })
    router.push("/account")
  }

  const handleSendCode = async () => {
    if (!phoneNumber || phoneNumber.length < 10) {
      setSignupError("Введіть коректний номер телефону")
      return
    }
    setSignupError(null)
    setSendingCode(true)
    // Simulate SMS sending delay
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setSendingCode(false)
    setCodeSent(true)
    toast({
      title: "Код надіслано",
      description: `SMS-код відправлено на номер ${phoneNumber}`,
    })
  }

  const handleVerifyCode = () => {
    if (!verificationCode || verificationCode.length < 4) {
      setSignupError("Введіть код з SMS")
      return
    }
    // Accept any code (simulated verification for diploma project)
    setPhoneVerified(true)
    setSignupError(null)
    toast({
      title: "Телефон підтверджено",
      description: "Номер телефону успішно верифіковано",
    })
  }

  const handleSignup = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSignupError(null)

    if (!phoneVerified) {
      setSignupError("Спочатку підтвердіть номер телефону")
      return
    }

    const form = new FormData(e.currentTarget)
    const name = String(form.get("signup-name") || "")
    const email = String(form.get("signup-email") || "")
    const password = String(form.get("signup-password") || "")
    const result = register(name, email, password)
    if (!result.ok) {
      setSignupError(result.error)
      return
    }
    toast({
      title: "Реєстрація успішна",
      description: `Вітаємо у React Store, ${name}!`,
    })
    router.push("/account")
  }

  return (
    <div className="min-h-[calc(100vh-200px)] bg-gradient-to-b from-muted/50 to-background flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-primary text-primary-foreground mb-4">
            <BookOpen className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-bold mb-1">Ласкаво просимо</h1>
          <p className="text-sm text-muted-foreground">Увійдіть або створіть акаунт у React Store</p>
        </div>

        <Card>
          <Tabs defaultValue="login" className="w-full">
            <CardHeader className="pb-4">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Вхід</TabsTrigger>
                <TabsTrigger value="signup">Реєстрація</TabsTrigger>
              </TabsList>
            </CardHeader>

            {/* Login */}
            <TabsContent value="login" className="m-0">
              <CardHeader className="pt-2">
                <CardTitle>Вхід до акаунту</CardTitle>
                <CardDescription>Введіть свої дані для входу</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  {loginError && (
                    <div className="flex items-start gap-2 rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
                      <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      <span>{loginError}</span>
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="login-email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="login-email"
                        name="login-email"
                        type="email"
                        placeholder="your@email.com"
                        required
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="login-password">Пароль</Label>
                      <Link href="#" className="text-xs text-primary hover:underline">
                        Забули пароль?
                      </Link>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="login-password"
                        name="login-password"
                        type={showLoginPass ? "text" : "password"}
                        placeholder="Введіть пароль"
                        required
                        className="pl-10 pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPass((p) => !p)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        aria-label={showLoginPass ? "Сховати пароль" : "Показати пароль"}
                      >
                        {showLoginPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Checkbox id="remember" />
                    <Label htmlFor="remember" className="text-sm font-normal cursor-pointer">
                      Запам&apos;ятати мене
                    </Label>
                  </div>

                  <Button type="submit" className="w-full">
                    Увійти
                  </Button>
                </form>
              </CardContent>
            </TabsContent>

            {/* Signup */}
            <TabsContent value="signup" className="m-0">
              <CardHeader className="pt-2">
                <CardTitle>Створити акаунт</CardTitle>
                <CardDescription>Зареєструйтесь, щоб почати покупки</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSignup} className="space-y-4">
                  {signupError && (
                    <div className="flex items-start gap-2 rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
                      <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      <span>{signupError}</span>
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="signup-name">Ім&apos;я</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="signup-name"
                        name="signup-name"
                        type="text"
                        placeholder="Ваше ім'я"
                        required
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="signup-email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="signup-email"
                        name="signup-email"
                        type="email"
                        placeholder="your@email.com"
                        required
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="signup-password">Пароль</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="signup-password"
                        name="signup-password"
                        type={showSignupPass ? "text" : "password"}
                        placeholder="Мінімум 8 символів"
                        required
                        minLength={8}
                        className="pl-10 pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowSignupPass((p) => !p)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        aria-label={showSignupPass ? "Сховати пароль" : "Показати пароль"}
                      >
                        {showSignupPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Phone verification */}
                  <div className="space-y-3 rounded-lg border bg-muted/30 p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Phone className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium">Підтвердження телефону</span>
                      {phoneVerified && (
                        <span className="ml-auto flex items-center gap-1 text-xs text-green-600">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Підтверджено
                        </span>
                      )}
                    </div>

                    {!phoneVerified && (
                      <>
                        <div className="space-y-2">
                          <Label htmlFor="signup-phone">Номер телефону</Label>
                          <div className="flex gap-2">
                            <div className="relative flex-1">
                              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                              <Input
                                id="signup-phone"
                                type="tel"
                                placeholder="+380 XX XXX XX XX"
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value)}
                                disabled={codeSent}
                                className="pl-10"
                              />
                            </div>
                            {!codeSent && (
                              <Button
                                type="button"
                                variant="outline"
                                onClick={handleSendCode}
                                disabled={sendingCode || !phoneNumber}
                                className="whitespace-nowrap"
                              >
                                {sendingCode ? "Надсилання..." : "Отримати код"}
                              </Button>
                            )}
                          </div>
                        </div>

                        {codeSent && (
                          <div className="space-y-2">
                            <Label htmlFor="verification-code">Код з SMS</Label>
                            <div className="flex gap-2">
                              <Input
                                id="verification-code"
                                type="text"
                                placeholder="Введіть код"
                                value={verificationCode}
                                onChange={(e) => setVerificationCode(e.target.value)}
                                maxLength={6}
                                className="flex-1"
                              />
                              <Button type="button" onClick={handleVerifyCode} disabled={!verificationCode}>
                                Підтвердити
                              </Button>
                            </div>
                            <p className="text-xs text-muted-foreground">
                              Не отримали код?{" "}
                              <button
                                type="button"
                                onClick={() => {
                                  setCodeSent(false)
                                  setVerificationCode("")
                                }}
                                className="text-primary hover:underline"
                              >
                                Надіслати повторно
                              </button>
                            </p>
                          </div>
                        )}
                      </>
                    )}

                    {phoneVerified && (
                      <p className="text-sm text-muted-foreground">
                        Номер <span className="font-medium">{phoneNumber}</span> успішно підтверджено
                      </p>
                    )}
                  </div>

                  <div className="rounded-lg border border-border bg-muted/30 p-3">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="terms"
                        required
                        className="mt-0.5 h-5 w-5 flex-shrink-0 border-2 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                      />
                      <label
                        htmlFor="terms"
                        className="text-xs font-medium cursor-pointer leading-snug text-foreground select-none"
                      >
                        Я погоджуюсь з{" "}
                        <Link href="/terms" className="text-primary hover:underline font-medium">
                          умовами використання
                        </Link>{" "}
                        та{" "}
                        <Link href="/privacy" className="text-primary hover:underline font-medium">
                          політикою конфіденційності
                        </Link>
                      </label>
                    </div>
                  </div>

                  <Button type="submit" className="w-full">
                    Створити акаунт
                  </Button>
                </form>
              </CardContent>
            </TabsContent>
          </Tabs>
        </Card>

        <p className="text-center text-xs text-muted-foreground mt-6">
          Маєте проблеми зі входом?{" "}
          <Link href="/contact" className="text-primary hover:underline">
            Зв&apos;яжіться з нами
          </Link>
        </p>
      </div>
    </div>
  )
}
