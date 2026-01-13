"use client"

import useSWR from "swr"
import { bookingService } from "@/services/booking-service"

export function useBookings(page = 0, size = 10) {
  const { data, error, isLoading, mutate } = useSWR(
    ["bookings", page, size],
    () => bookingService.getAllBookings(page, size),
    { revalidateOnFocus: false },
  )

  return {
    bookings: data?.content || [],
    totalPages: data?.totalPages || 0,
    totalElements: data?.totalElements || 0,
    isLoading,
    error,
    mutate,
  }
}

export function useUserBookings(page = 0, size = 10) {
  const { data, error, isLoading, mutate } = useSWR(
    ["user-bookings", page, size],
    () => bookingService.getUserBookings(page, size),
    { revalidateOnFocus: false },
  )

  return {
    bookings: data?.content || [],
    totalPages: data?.totalPages || 0,
    totalElements: data?.totalElements || 0,
    isLoading,
    error,
    mutate,
  }
}

export function useBooking(id: string | null) {
  const { data, error, isLoading, mutate } = useSWR(
    id ? ["booking", id] : null,
    () => bookingService.getBookingById(id!),
    { revalidateOnFocus: false },
  )

  return {
    booking: data,
    isLoading,
    error,
    mutate,
  }
}
