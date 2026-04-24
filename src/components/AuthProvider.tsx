"use client"
import * as React from "react"
import { useAuthStore } from "@/store/useAuthStore"
import { User } from "@/types"

export function AuthProvider({ user, children }: { user: Omit<User, "password"> | null, children: React.ReactNode }) {
  const setUser = useAuthStore((state) => state.setUser)
  const isInitialized = React.useRef(false)

  if (!isInitialized.current) {
    setUser(user)
    isInitialized.current = true
  }

  return <>{children}</>
}
