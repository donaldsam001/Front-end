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
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Plus, Search, MoreVertical, Pencil, Trash2, PlaneIcon } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { Flight } from "@/lib/types"

const mockFlights: Flight[] = [
  {
    id: "1",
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
  {
    id: "2",
    flightNumber: "SW202",
    airline: "SkyWay",
    origin: { code: "LAX", name: "Los Angeles Intl", city: "Los Angeles", country: "USA" },
    destination: { code: "ORD", name: "O'Hare Intl", city: "Chicago", country: "USA" },
    departureTime: "2025-12-05T14:00:00",
    arrivalTime: "2025-12-05T20:00:00",
    duration: 240,
    price: 249,
    currency: "USD",
    availableSeats: 12,
    totalSeats: 180,
    aircraft: "Airbus A320",
    status: "BOARDING",
  },
  {
    id: "3",
    flightNumber: "SW303",
    airline: "SkyWay",
    origin: { code: "MIA", name: "Miami Intl", city: "Miami", country: "USA" },
    destination: { code: "JFK", name: "John F. Kennedy", city: "New York", country: "USA" },
    departureTime: "2025-12-05T16:30:00",
    arrivalTime: "2025-12-05T19:45:00",
    duration: 195,
    price: 199,
    currency: "USD",
    availableSeats: 0,
    totalSeats: 150,
    aircraft: "Boeing 737-700",
    status: "DELAYED",
  },
]

export default function FlightsManagementPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [page, setPage] = useState(0)

  const columns = [
    {
      key: "flight",
      header: "Flight",
      render: (flight: Flight) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <PlaneIcon className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-medium">{flight.flightNumber}</p>
            <p className="text-sm text-muted-foreground">{flight.aircraft}</p>
          </div>
        </div>
      ),
    },
    {
      key: "route",
      header: "Route",
      render: (flight: Flight) => (
        <div>
          <p className="font-medium">
            {flight.origin.code} → {flight.destination.code}
          </p>
          <p className="text-sm text-muted-foreground">
            {flight.origin.city} to {flight.destination.city}
          </p>
        </div>
      ),
    },
    {
      key: "schedule",
      header: "Schedule",
      render: (flight: Flight) => (
        <div>
          <p className="font-medium">
            {new Date(flight.departureTime).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
          <p className="text-sm text-muted-foreground">{new Date(flight.departureTime).toLocaleDateString()}</p>
        </div>
      ),
    },
    {
      key: "seats",
      header: "Seats",
      render: (flight: Flight) => (
        <div>
          <p className="font-medium">
            {flight.availableSeats}/{flight.totalSeats}
          </p>
          <p className="text-sm text-muted-foreground">
            {Math.round(((flight.totalSeats - flight.availableSeats) / flight.totalSeats) * 100)}% booked
          </p>
        </div>
      ),
    },
    {
      key: "price",
      header: "Price",
      render: (flight: Flight) => <span className="font-medium">${flight.price}</span>,
    },
    {
      key: "status",
      header: "Status",
      render: (flight: Flight) => <StatusBadge status={flight.status} />,
    },
    {
      key: "actions",
      header: "",
      className: "w-12",
      render: (flight: Flight) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <Pencil className="mr-2 h-4 w-4" />
              Edit Flight
            </DropdownMenuItem>
            <DropdownMenuItem>Update Status</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">
              <Trash2 className="mr-2 h-4 w-4" />
              Cancel Flight
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader title="Flight Management" description="Manage flights and schedules">
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Flight
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Flight</DialogTitle>
              <DialogDescription>Add a new flight to the schedule</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Flight Number</Label>
                  <Input placeholder="SW101" />
                </div>
                <div className="space-y-2">
                  <Label>Aircraft</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select aircraft" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="737-800">Boeing 737-800</SelectItem>
                      <SelectItem value="737-700">Boeing 737-700</SelectItem>
                      <SelectItem value="a320">Airbus A320</SelectItem>
                      <SelectItem value="a321">Airbus A321</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Origin</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select origin" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="JFK">JFK - New York</SelectItem>
                      <SelectItem value="LAX">LAX - Los Angeles</SelectItem>
                      <SelectItem value="ORD">ORD - Chicago</SelectItem>
                      <SelectItem value="MIA">MIA - Miami</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Destination</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select destination" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="JFK">JFK - New York</SelectItem>
                      <SelectItem value="LAX">LAX - Los Angeles</SelectItem>
                      <SelectItem value="ORD">ORD - Chicago</SelectItem>
                      <SelectItem value="MIA">MIA - Miami</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Departure Date</Label>
                  <Input type="date" />
                </div>
                <div className="space-y-2">
                  <Label>Departure Time</Label>
                  <Input type="time" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Base Price ($)</Label>
                  <Input type="number" placeholder="299" />
                </div>
                <div className="space-y-2">
                  <Label>Total Seats</Label>
                  <Input type="number" placeholder="180" />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setIsCreateOpen(false)}>Create Flight</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </PageHeader>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search flights..."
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
            <SelectItem value="SCHEDULED">Scheduled</SelectItem>
            <SelectItem value="BOARDING">Boarding</SelectItem>
            <SelectItem value="DELAYED">Delayed</SelectItem>
            <SelectItem value="DEPARTED">Departed</SelectItem>
            <SelectItem value="ARRIVED">Arrived</SelectItem>
            <SelectItem value="CANCELLED">Cancelled</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue="today">
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Date" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="today">Today</SelectItem>
            <SelectItem value="tomorrow">Tomorrow</SelectItem>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Flights Table */}
      <DataTable
        columns={columns}
        data={mockFlights}
        page={page}
        totalPages={1}
        onPageChange={setPage}
        emptyMessage="No flights found"
      />
    </div>
  )
}
