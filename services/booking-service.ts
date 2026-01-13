import { apiClient } from "@/lib/api-client"
import type { Booking, CreateBookingData, PaginatedResponse } from "@/lib/types"

export const bookingService = {
  async createBooking(data: CreateBookingData): Promise<Booking> {
    const response = await apiClient.post<Booking>("/bookings", data)
    return response.data
  },

  async getBookingById(id: string): Promise<Booking> {
    const response = await apiClient.get<Booking>(`/bookings/${id}`)
    return response.data
  },

  async getBookingByReference(reference: string): Promise<Booking> {
    const response = await apiClient.get<Booking>(`/bookings/reference/${reference}`)
    return response.data
  },

  async getUserBookings(page = 0, size = 10): Promise<PaginatedResponse<Booking>> {
    const response = await apiClient.get<PaginatedResponse<Booking>>("/bookings/my-bookings", {
      params: { page, size },
    })
    return response.data
  },

  async getAllBookings(page = 0, size = 10): Promise<PaginatedResponse<Booking>> {
    const response = await apiClient.get<PaginatedResponse<Booking>>("/bookings", {
      params: { page, size },
    })
    return response.data
  },

  async cancelBooking(id: string): Promise<Booking> {
    const response = await apiClient.post<Booking>(`/bookings/${id}/cancel`)
    return response.data
  },

  async confirmBooking(id: string): Promise<Booking> {
    const response = await apiClient.post<Booking>(`/bookings/${id}/confirm`)
    return response.data
  },

  async updateBooking(id: string, data: Partial<CreateBookingData>): Promise<Booking> {
    const response = await apiClient.put<Booking>(`/bookings/${id}`, data)
    return response.data
  },
}
