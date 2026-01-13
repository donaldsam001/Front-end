import { apiClient } from "@/lib/api-client"
import type { AuthResponse, LoginCredentials, RegisterData, User } from "@/lib/types"

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>("/auth/login", credentials)
    return response.data
  },

  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>("/auth/register", data)
    return response.data
  },

  async logout(): Promise<void> {
    await apiClient.post("/auth/logout")
  },

  async refreshToken(refreshToken: string): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>("/auth/refresh", { refreshToken })
    return response.data
  },

  async getCurrentUser(): Promise<User> {
    const response = await apiClient.get<User>("/auth/me")
    return response.data
  },

  async forgotPassword(email: string): Promise<void> {
    await apiClient.post("/auth/forgot-password", { email })
  },

  async resetPassword(token: string, password: string): Promise<void> {
    await apiClient.post("/auth/reset-password", { token, password })
  },
}
