import { apiClient } from "@/lib/api-client"
import type { BookingStatistics, DashboardStats, RevenueData } from "@/lib/types"

export const statisticsService = {
  async getDashboardStats(): Promise<DashboardStats> {
    const response = await apiClient.get<DashboardStats>("/statistics/dashboard")
    return response.data
  },

  async getRevenueData(period: "daily" | "weekly" | "monthly"): Promise<RevenueData[]> {
    const response = await apiClient.get<RevenueData[]>(`/statistics/revenue/${period}`)
    return response.data
  },

  async getBookingStatistics(): Promise<BookingStatistics> {
    const response = await apiClient.get<BookingStatistics>("/statistics/bookings")
    return response.data
  },

  async getFlightStatistics() {
    const response = await apiClient.get("/statistics/flights")
    return response.data
  },

  async exportReport(type: "revenue" | "bookings" | "users", format: "csv" | "pdf") {
    const response = await apiClient.get(`/statistics/export/${type}`, {
      params: { format },
      responseType: "blob",
    })
    return response.data
  },
}
