import { create } from "zustand"
import type { Flight, Passenger, Seat } from "@/lib/types"

interface BookingState {
  selectedFlight: Flight | null
  returnFlight: Flight | null
  passengers: Passenger[]
  selectedSeats: Seat[]
  cabinClass: "ECONOMY" | "BUSINESS" | "FIRST"
  searchParams: {
    origin: string
    destination: string
    departureDate: string
    returnDate: string
    passengers: number
    tripType: "one-way" | "round-trip"
  }
  setSelectedFlight: (flight: Flight | null) => void
  setReturnFlight: (flight: Flight | null) => void
  setPassengers: (passengers: Passenger[]) => void
  addPassenger: (passenger: Passenger) => void
  removePassenger: (index: number) => void
  updatePassenger: (index: number, passenger: Passenger) => void
  setSelectedSeats: (seats: Seat[]) => void
  addSeat: (seat: Seat) => void
  removeSeat: (seatId: string) => void
  setCabinClass: (cabinClass: "ECONOMY" | "BUSINESS" | "FIRST") => void
  setSearchParams: (params: Partial<BookingState["searchParams"]>) => void
  getTotalPrice: () => number
  clearBooking: () => void
}

export const useBookingStore = create<BookingState>((set, get) => ({
  selectedFlight: null,
  returnFlight: null,
  passengers: [],
  selectedSeats: [],
  cabinClass: "ECONOMY",
  searchParams: {
    origin: "",
    destination: "",
    departureDate: "",
    returnDate: "",
    passengers: 1,
    tripType: "one-way",
  },

  setSelectedFlight: (flight) => set({ selectedFlight: flight }),
  setReturnFlight: (flight) => set({ returnFlight: flight }),
  setPassengers: (passengers) => set({ passengers }),
  addPassenger: (passenger) => set((state) => ({ passengers: [...state.passengers, passenger] })),
  removePassenger: (index) =>
    set((state) => ({
      passengers: state.passengers.filter((_, i) => i !== index),
    })),
  updatePassenger: (index, passenger) =>
    set((state) => ({
      passengers: state.passengers.map((p, i) => (i === index ? passenger : p)),
    })),
  setSelectedSeats: (seats) => set({ selectedSeats: seats }),
  addSeat: (seat) => set((state) => ({ selectedSeats: [...state.selectedSeats, seat] })),
  removeSeat: (seatId) =>
    set((state) => ({
      selectedSeats: state.selectedSeats.filter((s) => s.id !== seatId),
    })),
  setCabinClass: (cabinClass) => set({ cabinClass }),
  setSearchParams: (params) =>
    set((state) => ({
      searchParams: { ...state.searchParams, ...params },
    })),
  getTotalPrice: () => {
    const state = get()
    const flightPrice = state.selectedFlight?.price || 0
    const returnPrice = state.returnFlight?.price || 0
    const seatsPrice = state.selectedSeats.reduce((sum, seat) => sum + seat.price, 0)
    const passengerCount = state.passengers.length || 1
    return (flightPrice + returnPrice) * passengerCount + seatsPrice
  },
  clearBooking: () =>
    set({
      selectedFlight: null,
      returnFlight: null,
      passengers: [],
      selectedSeats: [],
    }),
}))
