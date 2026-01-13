import { apiClient } from "@/lib/api-client"
import type { Flight, FlightSearchParams, PaginatedResponse, Seat } from "@/lib/types"

export const flightService = {
  async searchFlights(params: FlightSearchParams): Promise<Flight[]> {
    const response = await apiClient.get<Flight[]>("/flights/search", { params })
    return response.data
  },

  async getFlightById(id: string): Promise<Flight> {
    const response = await apiClient.get<Flight>(`/flights/${id}`)
    return response.data
  },

  async getAllFlights(page = 0, size = 10): Promise<PaginatedResponse<Flight>> {
    const response = await apiClient.get<PaginatedResponse<Flight>>("/flights", {
      params: { page, size },
    })
    return response.data
  },

  async createFlight(flight: Partial<Flight>): Promise<Flight> {
    const response = await apiClient.post<Flight>("/flights", flight)
    return response.data
  },

  async updateFlight(id: string, flight: Partial<Flight>): Promise<Flight> {
    const response = await apiClient.put<Flight>(`/flights/${id}`, flight)
    return response.data
  },

  async deleteFlight(id: string): Promise<void> {
    await apiClient.delete(`/flights/${id}`)
  },

  async getFlightSeats(flightId: string): Promise<Seat[]> {
    const response = await apiClient.get<Seat[]>(`/flights/${flightId}/seats`)
    return response.data
  },

  async updateFlightStatus(id: string, status: Flight["status"]): Promise<Flight> {
    const response = await apiClient.patch<Flight>(`/flights/${id}/status`, { status })
    return response.data
  },
}
