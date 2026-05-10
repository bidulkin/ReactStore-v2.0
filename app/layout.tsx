import { ThemeProvider } from "@/components/theme-provider"
import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CartProvider } from "@/lib/cart-context"
import { WishlistProvider } from "@/lib/wishlist-context"
import { AuthProvider } from "@/lib/auth-context"
import { OrdersProvider } from "@/lib/orders-context"
import { Toaster } from "@/components/ui/toaster"

export const metadata: Metadata = {
  title: "React Store - Магазин технічних книг",
  description: "React Store — онлайн-магазин технічних книг в Україні",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="uk" className="bg-background" suppressHydrationWarning>
      <body className={`font-sans antialiased`} suppressHydrationWarning>
        <ThemeProvider
  attribute="class"
  defaultTheme="system"
  enableSystem
  disableTransitionOnChange
>
  <AuthProvider>
    <OrdersProvider>
      <CartProvider>
        <WishlistProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <Toaster />
        </WishlistProvider>
      </CartProvider>
    </OrdersProvider>
  </AuthProvider>
  <Analytics />
</ThemeProvider>
      </body>
    </html>
  )
}
