"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type UserRole = "customer" | "startup" | "admin"

export interface AuthUser {
  name: string
  email: string
  role: UserRole
  avatar: string
  company?: string
  phone?: string
  title?: string
}

interface AuthContextType {
  user: AuthUser | null
  login: (email: string, password: string, role: UserRole) => boolean
  register: (userData: Omit<AuthUser, "avatar"> & { password: string }) => boolean
  logout: () => void
  isLoggedIn: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const DEMO_USERS: (AuthUser & { password: string })[] = [
  {
    name: "Sok Dara",
    email: "startup@demo.com",
    password: "demo123",
    role: "startup",
    avatar: "SD",
    company: "KhmerTech Solutions",
  },
  {
    name: "Channary Lim",
    email: "customer@demo.com",
    password: "demo123",
    role: "customer",
    avatar: "CL",
    company: "SiemReap Ventures",
    title: "Investment Manager",
  },
  {
    name: "Admin User",
    email: "admin@cbh.com",
    password: "admin123",
    role: "admin",
    avatar: "AD",
    company: "Cambodian Business Hub",
  },
]

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    try {
      const stored = sessionStorage.getItem("cbh_user")
      if (stored) {
        setUser(JSON.parse(stored))
      }
    } catch {
      // ignore parse errors
    }
  }, [])

  const login = (email: string, _password: string, role: UserRole): boolean => {
    const found = DEMO_USERS.find(
      (u) => u.email === email && u.role === role
    )
    if (found) {
      const { password: _, ...userData } = found
      setUser(userData)
      sessionStorage.setItem("cbh_user", JSON.stringify(userData))
      return true
    }
    // For demo purposes, allow any login
    const initials = email.substring(0, 2).toUpperCase()
    const newUser: AuthUser = {
      name: email.split("@")[0],
      email,
      role,
      avatar: initials,
    }
    setUser(newUser)
    sessionStorage.setItem("cbh_user", JSON.stringify(newUser))
    return true
  }

  const register = (userData: Omit<AuthUser, "avatar"> & { password: string }): boolean => {
    const { password: _, ...rest } = userData
    const initials = rest.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .substring(0, 2)
    const newUser: AuthUser = { ...rest, avatar: initials }
    setUser(newUser)
    sessionStorage.setItem("cbh_user", JSON.stringify(newUser))
    return true
  }

  const logout = () => {
    setUser(null)
    sessionStorage.removeItem("cbh_user")
  }

  if (!mounted) {
    return (
      <AuthContext.Provider value={{ user: null, login, register, logout, isLoggedIn: false }}>
        {children}
      </AuthContext.Provider>
    )
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoggedIn: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
