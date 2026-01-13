"use client"

import { useState } from "react"
import { PageHeader } from "@/components/ui/page-header"
import { DataTable } from "@/components/ui/data-table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { StatusBadge } from "@/components/ui/status-badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, MoreVertical, Eye, Pencil, X, Printer } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { Booking } from "@/lib/types"

const mockBookings: Booking[] = [
  {
    id: "1",
    bookingReference: "SW-123456",
    userId: "u1",
    flight: {
      id: "f1",
      flightNumber: "SW101",
      airline: "SkyWay",
      origin: { code: "JFK", name: "John F. Kennedy", city: "New York", country: "USA" },
      destination: { code: "LAX", name: "Los Angeles Intl", city: "Los Angeles", country: "USA" },
      departureTime: "2025-12-05T08:00:00",
      arrivalTime: "2025-12-05T11:30:00",
      duration: 330,
      price: 299,
      currency: "USD",
      availableSeats: 45,
      totalSeats: 180,
      aircraft: "Boeing 737-800",
      status: "SCHEDULED",
    },
    passengers: [
      {
        id: "p1",
        firstName: "John",
        lastName: "Smith",
        email: "john@email.com",
        phone: "+1234567890",
        dateOfBirth: "1985-05-15",
        passportNumber: "AB1234567",
        nationality: "USA",
      },
    ],
    seats: [],
    status: "CONFIRMED",
    totalPrice: 335,
    currency: "USD",
    paymentStatus: "PAID",
    createdAt: "2025-12-03T10:00:00",
    updatedAt: "2025-12-03T10:00:00",
  },
  {
    id: "2",
    bookingReference: "SW-123457",
    userId: "u2",
    flight: {
      id: "f2",
      flightNumber: "SW202",
      airline: "SkyWay",
      origin: { code: "ORD", name: "O'Hare Intl", city: "Chicago", country: "USA" },
      destination: { code: "MIA", name: "Miami Intl", city: "Miami", country: "USA" },
      departureTime: "2025-12-06T14:00:00",
      arrivalTime: "2025-12-06T18:30:00",
      duration: 270,
      price: 249,
      currency: "USD",
      availableSeats: 32,
      totalSeats: 180,
      aircraft: "Airbus A320",
      status: "SCHEDULED",
    },
    passengers: [
      {
        id: "p2",
        firstName: "Emily",
        lastName: "Johnson",
        email: "emily@email.com",
        phone: "+1987654321",
        dateOfBirth: "1990-08-20",
        passportNumber: "CD7654321",
        nationality: "USA",
      },
      {
        id: "p3",
        firstName: "Michael",
        lastName: "Johnson",
        email: "michael@email.com",
        phone: "+1987654322",
        dateOfBirth: "1988-03-12",
        passportNumber: "CD7654322",
        nationality: "USA",
      },
    ],
    seats: [],
    status: "PENDING",
    totalPrice: 558,
    currency: "USD",
    paymentStatus: "PENDING",
    createdAt: "2025-12-03T11:30:00",
    updatedAt: "2025-12-03T11:30:00",
  },
]

export default function ReservationsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null)
  const [isViewOpen, setIsViewOpen] = useState(false)
  const [page, setPage] = useState(0)

  const columns = [
    {
      key: "reference",
      header: "Reference",
      render: (booking: Booking) => <span className="font-mono font-medium">{booking.bookingReference}</span>,
    },
    {
      key: "customer",
      header: "Customer",
      render: (booking: Booking) => (
        <div>
          <p className="font-medium">
            {booking.passengers[0]?.firstName} {booking.passengers[0]?.lastName}
          </p>
          <p className="text-sm text-muted-foreground">
            {booking.passengers.length} passenger
            {booking.passengers.length > 1 ? "s" : ""}
          </p>
        </div>
      ),
    },
    {
      key: "flight",
      header: "Flight",
      render: (booking: Booking) => (
        <div>
          <p className="font-medium">{booking.flight.flightNumber}</p>
          <p className="text-sm text-muted-foreground">
            {booking.flight.origin.code} → {booking.flight.destination.code}
          </p>
        </div>
      ),
    },
    {
      key: "date",
      header: "Date",
      render: (booking: Booking) => new Date(booking.flight.departureTime).toLocaleDateString(),
    },
    {
      key: "amount",
      header: "Amount",
      render: (booking: Booking) => <span className="font-medium">${booking.totalPrice}</span>,
    },
    {
      key: "status",
      header: "Status",
      render: (booking: Booking) => <StatusBadge status={booking.status} />,
    },
    {
      key: "payment",
      header: "Payment",
      render: (booking: Booking) => <StatusBadge status={booking.paymentStatus} />,
    },
    {
      key: "actions",
      header: "",
      className: "w-12",
      render: (booking: Booking) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              onClick={() => {
                setSelectedBooking(booking)
                setIsViewOpen(true)
              }}
            >
              <Eye className="mr-2 h-4 w-4" />
              View Details
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Pencil className="mr-2 h-4 w-4" />
              Edit Booking
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Printer className="mr-2 h-4 w-4" />
              Print Ticket
            </DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">
              <X className="mr-2 h-4 w-4" />
              Cancel Booking
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader title="Reservations" description="Manage all booking reservations" />

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by reference or customer..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select defaultValue="all">
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="PENDING">Pending</SelectItem>
            <SelectItem value="CONFIRMED">Confirmed</SelectItem>
            <SelectItem value="CANCELLED">Cancelled</SelectItem>
            <SelectItem value="COMPLETED">Completed</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue="all">
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Payment" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Payments</SelectItem>
            <SelectItem value="PENDING">Pending</SelectItem>
            <SelectItem value="PAID">Paid</SelectItem>
            <SelectItem value="REFUNDED">Refunded</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Bookings Table */}
      <DataTable
        columns={columns}
        data={mockBookings}
        page={page}
        totalPages={1}
        onPageChange={setPage}
        emptyMessage="No reservations found"
      />

      {/* View Details Dialog */}
      <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Booking Details</DialogTitle>
            <DialogDescription>Reference: {selectedBooking?.bookingReference}</DialogDescription>
          </DialogHeader>

          {selectedBooking && (
            <div className="space-y-6">
              {/* Flight Info */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Flight Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Flight</span>
                    <span className="font-medium">{selectedBooking.flight.flightNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Route</span>
                    <span className="font-medium">
                      {selectedBooking.flight.origin.city} → {selectedBooking.flight.destination.city}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date</span>
                    <span className="font-medium">
                      {new Date(selectedBooking.flight.departureTime).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Time</span>
                    <span className="font-medium">
                      {new Date(selectedBooking.flight.departureTime).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </CardContent>
              </Card>

              {/* Passengers */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Passengers</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {selectedBooking.passengers.map((passenger, index) => (
                      <div key={passenger.id} className="flex items-center justify-between rounded-lg border p-3">
                        <div>
                          <p className="font-medium">
                            {passenger.firstName} {passenger.lastName}
                          </p>
                          <p className="text-sm text-muted-foreground">{passenger.email}</p>
                        </div>
                        <span className="text-sm text-muted-foreground">Passenger {index + 1}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Payment */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Payment Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Status</span>
                    <StatusBadge status={selectedBooking.paymentStatus} />
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Amount</span>
                    <span className="text-lg font-bold">${selectedBooking.totalPrice}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsViewOpen(false)}>
              Close
            </Button>
            <Button>
              <Printer className="mr-2 h-4 w-4" />
              Print Ticket
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
