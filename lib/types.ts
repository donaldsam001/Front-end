// User & Auth Types
export type UserRole = "ADMIN" | "MANAGEMENT" | "SALES_AGENT" | "CUSTOMER"

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: UserRole
  phone?: string
  createdAt: string
  updatedAt: string
}

export interface AuthResponse {
  accessToken: string
  refreshToken: string
  user: User
  expiresIn: number
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData extends LoginCredentials {
  firstName: string
  lastName: string
  phone?: string
}

// Flight Types
export interface Airport {
  code: string
  name: string
  city: string
  country: string
}

export interface Flight {
  id: string
  flightNumber: string
  airline: string
  origin: Airport
  destination: Airport
  departureTime: string
  arrivalTime: string
  duration: number
  price: number
  currency: string
  availableSeats: number
  totalSeats: number
  aircraft: string
  status: "SCHEDULED" | "DELAYED" | "CANCELLED" | "BOARDING" | "DEPARTED" | "ARRIVED"
}

export interface FlightSearchParams {
  origin: string
  destination: string
  departureDate: string
  returnDate?: string
  passengers: number
  cabinClass: "ECONOMY" | "BUSINESS" | "FIRST"
}

// Booking Types
export interface Passenger {
  id?: string
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
  passportNumber: string
  nationality: string
}

export interface Seat {
  id: string
  seatNumber: string
  seatClass: "ECONOMY" | "BUSINESS" | "FIRST"
  isAvailable: boolean
  price: number
  row: number
  column: string
}

export interface Booking {
  id: string
  bookingReference: string
  userId: string
  flight: Flight
  passengers: Passenger[]
  seats: Seat[]
  status: "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED"
  totalPrice: number
  currency: string
  paymentStatus: "PENDING" | "PAID" | "REFUNDED" | "FAILED"
  createdAt: string
  updatedAt: string
}

export interface CreateBookingData {
  flightId: string
  passengers: Passenger[]
  seatIds: string[]
  paymentMethodId?: string
}

// Payment Types
export interface PaymentMethod {
  id: string
  type: "CREDIT_CARD" | "DEBIT_CARD" | "PAYPAL"
  last4: string
  brand: string
  expiryMonth: number
  expiryYear: number
}

export interface PaymentData {
  bookingId: string
  amount: number
  currency: string
  paymentMethodId: string
}

export interface PaymentResult {
  id: string
  status: "SUCCESS" | "FAILED" | "PENDING"
  transactionId: string
  amount: number
  currency: string
}

// Statistics Types
export interface DashboardStats {
  totalBookings: number
  totalRevenue: number
  totalFlights: number
  totalUsers: number
  bookingsToday: number
  revenueToday: number
}

export interface RevenueData {
  date: string
  revenue: number
  bookings: number
}

export interface BookingStatistics {
  daily: RevenueData[]
  weekly: RevenueData[]
  monthly: RevenueData[]
}

// Pagination
export interface PaginatedResponse<T> {
  content: T[]
  totalElements: number
  totalPages: number
  size: number
  number: number
  first: boolean
  last: boolean
}

// API Error
export interface ApiError {
  message: string
  status: number
  errors?: Record<string, string[]>
}
