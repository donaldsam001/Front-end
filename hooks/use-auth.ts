"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/store/auth-store"
import { authService } from "@/services/auth-service"
import type { LoginCredentials, RegisterData, UserRole } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"

export function useAuth() {
  const router = useRouter()
  const { toast } = useToast()
  const { user, isAuthenticated, isLoading, login, logout, setLoading, hasRole } = useAuthStore()

  useEffect(() => {
    const initAuth = async () => {
      const token = useAuthStore.getState().accessToken
      if (token && !user) {
        try {
          const currentUser = await authService.getCurrentUser()
          useAuthStore.getState().setUser(currentUser)
        } catch {
          useAuthStore.getState().logout()
        }
      }
      setLoading(false)
    }
    initAuth()
  }, [user, setLoading])

  const handleLogin = async (credentials: LoginCredentials) => {
    try {
      setLoading(true)
      const response = await authService.login(credentials)
      login(response.user, response.accessToken, response.refreshToken)
      toast({
        title: "Welcome back!",
        description: `Logged in as ${response.user.firstName}`,
      })
      redirectByRole(response.user.role)
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Login failed"
      toast({
        title: "Login Failed",
        description: message,
        variant: "destructive",
      })
      throw error
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (data: RegisterData) => {
    try {
      setLoading(true)
      const response = await authService.register(data)
      login(response.user, response.accessToken, response.refreshToken)
      toast({
        title: "Welcome!",
        description: "Your account has been created successfully",
      })
      router.push("/customer")
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Registration failed"
      toast({
        title: "Registration Failed",
        description: message,
        variant: "destructive",
      })
      throw error
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    try {
      await authService.logout()
    } finally {
      logout()
      router.push("/login")
      toast({
        title: "Logged out",
        description: "You have been logged out successfully",
      })
    }
  }

  const redirectByRole = (role: UserRole) => {
    switch (role) {
      case "ADMIN":
        router.push("/admin")
        break
      case "MANAGEMENT":
        router.push("/management")
        break
      case "SALES_AGENT":
        router.push("/sales")
        break
      case "CUSTOMER":
      default:
        router.push("/customer")
        break
    }
  }

  return {
    user,
    isAuthenticated,
    isLoading,
    hasRole,
    login: handleLogin,
    register: handleRegister,
    logout: handleLogout,
    redirectByRole,
  }
}
