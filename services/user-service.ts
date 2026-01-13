import { apiClient } from "@/lib/api-client"
import type { PaginatedResponse, User, UserRole } from "@/lib/types"

export const userService = {
  async getAllUsers(page = 0, size = 10): Promise<PaginatedResponse<User>> {
    const response = await apiClient.get<PaginatedResponse<User>>("/users", {
      params: { page, size },
    })
    return response.data
  },

  async getUserById(id: string): Promise<User> {
    const response = await apiClient.get<User>(`/users/${id}`)
    return response.data
  },

  async createUser(user: Partial<User> & { password: string }): Promise<User> {
    const response = await apiClient.post<User>("/users", user)
    return response.data
  },

  async updateUser(id: string, user: Partial<User>): Promise<User> {
    const response = await apiClient.put<User>(`/users/${id}`, user)
    return response.data
  },

  async deleteUser(id: string): Promise<void> {
    await apiClient.delete(`/users/${id}`)
  },

  async updateUserRole(id: string, role: UserRole): Promise<User> {
    const response = await apiClient.patch<User>(`/users/${id}/role`, { role })
    return response.data
  },

  async searchUsers(query: string): Promise<User[]> {
    const response = await apiClient.get<User[]>("/users/search", {
      params: { q: query },
    })
    return response.data
  },
}
