"use client"

import useSWR from "swr"
import { flightService } from "@/services/flight-service"
import type { FlightSearchParams } from "@/lib/types"

export function useFlights(page = 0, size = 10) {
  const { data, error, isLoading, mutate } = useSWR(
    ["flights", page, size],
    () => flightService.getAllFlights(page, size),
    { revalidateOnFocus: false },
  )

  return {
    flights: data?.content || [],
    totalPages: data?.totalPages || 0,
    totalElements: data?.totalElements || 0,
    isLoading,
    error,
    mutate,
  }
}

export function useFlight(id: string | null) {
  const { data, error, isLoading, mutate } = useSWR(
    id ? ["flight", id] : null,
    () => flightService.getFlightById(id!),
    { revalidateOnFocus: false },
  )

  return {
    flight: data,
    isLoading,
    error,
    mutate,
  }
}

export function useFlightSearch(params: FlightSearchParams | null) {
  const { data, error, isLoading, mutate } = useSWR(
    params ? ["flight-search", params] : null,
    () => flightService.searchFlights(params!),
    { revalidateOnFocus: false },
  )

  return {
    flights: data || [],
    isLoading,
    error,
    mutate,
  }
}

export function useFlightSeats(flightId: string | null) {
  const { data, error, isLoading, mutate } = useSWR(
    flightId ? ["flight-seats", flightId] : null,
    () => flightService.getFlightSeats(flightId!),
    { revalidateOnFocus: false },
  )

  return {
    seats: data || [],
    isLoading,
    error,
    mutate,
  }
}
