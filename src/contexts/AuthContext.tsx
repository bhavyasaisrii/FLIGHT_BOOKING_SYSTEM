"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import { storage, type StoredUser } from "../lib/localStorage"

interface AuthContextType {
  user: StoredUser | null
  loading: boolean
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: any }>
  signIn: (email: string, password: string) => Promise<{ error: any }>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<StoredUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const currentUser = storage.getCurrentUser()
    setUser(currentUser)
    setLoading(false)
  }, [])

  const signUp = async (email: string, password: string, fullName: string) => {
    try {
      const existing = storage.findUser(email)
      if (existing) {
        return { error: { message: "User already exists" } }
      }

      const newUser: StoredUser = {
        id: `user_${Date.now()}`,
        email,
        password,
        fullName,
      }

      storage.saveUser(newUser)
      storage.setCurrentUser(newUser)
      setUser(newUser)

      return { error: null }
    } catch (err: any) {
      return { error: err }
    }
  }

  const signIn = async (email: string, password: string) => {
    try {
      const user = storage.findUser(email)
      if (!user || user.password !== password) {
        return { error: { message: "Invalid email or password" } }
      }

      storage.setCurrentUser(user)
      setUser(user)
      return { error: null }
    } catch (err: any) {
      return { error: err }
    }
  }

  const signOut = async () => {
    storage.setCurrentUser(null)
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, loading, signUp, signIn, signOut }}>{children}</AuthContext.Provider>
}
