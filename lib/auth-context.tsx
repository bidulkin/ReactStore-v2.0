"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface User {
  id: string
  name: string
  email: string
  createdAt: string
}

interface StoredUser extends User {
  password: string
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoaded: boolean
  login: (email: string, password: string) => { ok: true } | { ok: false; error: string }
  register: (name: string, email: string, password: string) => { ok: true } | { ok: false; error: string }
  logout: () => void
  updateProfile: (data: Partial<Pick<User, "name" | "email">>) => void
  changePassword: (currentPassword: string, newPassword: string) => { ok: true } | { ok: false; error: string }
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const USERS_KEY = "rs_users"
const SESSION_KEY = "rs_session_user_id"

function readUsers(): StoredUser[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(USERS_KEY)
    return raw ? (JSON.parse(raw) as StoredUser[]) : []
  } catch {
    return []
  }
}

function writeUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  // Hydrate session from localStorage
  useEffect(() => {
    try {
      const sessionId = localStorage.getItem(SESSION_KEY)
      if (sessionId) {
        const found = readUsers().find((u) => u.id === sessionId)
        if (found) {
          const { password: _pw, ...safe } = found
          setUser(safe)
        } else {
          localStorage.removeItem(SESSION_KEY)
        }
      }
    } catch {
      // ignore
    }
    setIsLoaded(true)
  }, [])

  const login: AuthContextType["login"] = (email, password) => {
    const normalized = email.trim().toLowerCase()
    const users = readUsers()
    const found = users.find((u) => u.email.toLowerCase() === normalized)
    if (!found) {
      return { ok: false, error: "Користувача з таким email не знайдено" }
    }
    if (found.password !== password) {
      return { ok: false, error: "Невірний пароль" }
    }
    const { password: _pw, ...safe } = found
    setUser(safe)
    localStorage.setItem(SESSION_KEY, found.id)
    return { ok: true }
  }

  const register: AuthContextType["register"] = (name, email, password) => {
    const normalized = email.trim().toLowerCase()
    const users = readUsers()
    if (users.some((u) => u.email.toLowerCase() === normalized)) {
      return { ok: false, error: "Користувач з таким email вже існує" }
    }
    if (password.length < 8) {
      return { ok: false, error: "Пароль має містити мінімум 8 символів" }
    }
    const newUser: StoredUser = {
      id: `user_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      name: name.trim(),
      email: normalized,
      password,
      createdAt: new Date().toISOString(),
    }
    writeUsers([...users, newUser])
    const { password: _pw, ...safe } = newUser
    setUser(safe)
    localStorage.setItem(SESSION_KEY, newUser.id)
    return { ok: true }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem(SESSION_KEY)
  }

  const updateProfile: AuthContextType["updateProfile"] = (data) => {
    if (!user) return
    const users = readUsers()
    const idx = users.findIndex((u) => u.id === user.id)
    if (idx === -1) return
    const updated: StoredUser = {
      ...users[idx],
      name: data.name ?? users[idx].name,
      email: data.email ? data.email.trim().toLowerCase() : users[idx].email,
    }
    users[idx] = updated
    writeUsers(users)
    const { password: _pw, ...safe } = updated
    setUser(safe)
  }

  const changePassword: AuthContextType["changePassword"] = (currentPassword, newPassword) => {
    if (!user) return { ok: false, error: "Ви не увійшли в акаунт" }
    if (newPassword.length < 8) {
      return { ok: false, error: "Новий пароль має містити мінімум 8 символів" }
    }
    const users = readUsers()
    const idx = users.findIndex((u) => u.id === user.id)
    if (idx === -1) return { ok: false, error: "Користувача не знайдено" }
    if (users[idx].password !== currentPassword) {
      return { ok: false, error: "Поточний пароль введено невірно" }
    }
    if (users[idx].password === newPassword) {
      return { ok: false, error: "Новий пароль має відрізнятися від поточного" }
    }
    users[idx] = { ...users[idx], password: newPassword }
    writeUsers(users)
    return { ok: true }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoaded,
        login,
        register,
        logout,
        updateProfile,
        changePassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider")
  return ctx
}
