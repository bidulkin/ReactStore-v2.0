"use client"

import { createContext, useContext, useState, useEffect, useMemo, type ReactNode } from "react"
import { useAuth } from "./auth-context"

export interface OrderItem {
  id: number
  title: string
  author: string
  price: number
  image: string
  quantity: number
}

export interface Order {
  id: string
  userId: string
  createdAt: string
  status: "Очікує" | "В обробці" | "В дорозі" | "Доставлено" | "Скасовано"
  items: OrderItem[]
  subtotal: number
  deliveryFee: number
  total: number
  customer: {
    firstName: string
    lastName: string
    email: string
    phone: string
  }
  delivery: {
    method: string
    city: string
    warehouse: string
  }
  paymentMethod: string
  notes?: string
}

export type NewOrderInput = Omit<Order, "id" | "userId" | "createdAt" | "status">

interface OrdersContextType {
  orders: Order[]
  addOrder: (input: NewOrderInput) => Order | null
  isLoaded: boolean
}

const OrdersContext = createContext<OrdersContextType | undefined>(undefined)

const ORDERS_KEY = "rs_orders"

function readAllOrders(): Order[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(ORDERS_KEY)
    return raw ? (JSON.parse(raw) as Order[]) : []
  } catch {
    return []
  }
}

function writeAllOrders(orders: Order[]) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
}

function generateOrderId() {
  return `ORD-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
}

export function OrdersProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const [allOrders, setAllOrders] = useState<Order[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // Hydrate from localStorage
  useEffect(() => {
    setAllOrders(readAllOrders())
    setIsLoaded(true)
  }, [])

  // Persist on change
  useEffect(() => {
    if (isLoaded) {
      writeAllOrders(allOrders)
    }
  }, [allOrders, isLoaded])

  const addOrder: OrdersContextType["addOrder"] = (input) => {
    if (!user) return null
    const order: Order = {
      ...input,
      id: generateOrderId(),
      userId: user.id,
      createdAt: new Date().toISOString(),
      status: "В обробці",
    }
    setAllOrders((prev) => [order, ...prev])
    return order
  }

  // Only expose orders for the current user
  const orders = useMemo(
    () => (user ? allOrders.filter((o) => o.userId === user.id) : []),
    [allOrders, user],
  )

  return (
    <OrdersContext.Provider value={{ orders, addOrder, isLoaded }}>{children}</OrdersContext.Provider>
  )
}

export function useOrders() {
  const ctx = useContext(OrdersContext)
  if (!ctx) throw new Error("useOrders must be used within an OrdersProvider")
  return ctx
}
