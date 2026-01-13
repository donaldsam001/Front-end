"use client"

import { useState } from "react"
import { PageHeader } from "@/components/ui/page-header"
import { DataTable } from "@/components/ui/data-table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, MoreVertical, Eye, Mail, Phone, Calendar } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { User } from "@/lib/types"

interface CustomerUser extends User {
  totalBookings: number
  totalSpent: number
}

const mockCustomers: CustomerUser[] = [
  {
    id: "1",
    email: "john@example.com",
    firstName: "John",
    lastName: "Smith",
    role: "CUSTOMER",
    phone: "+1 (555) 123-4567",
    createdAt: "2024-01-15",
    updatedAt: "2024-12-01",
    totalBookings: 8,
    totalSpent: 4250,
  },
  {
    id: "2",
    email: "emily@example.com",
    firstName: "Emily",
    lastName: "Johnson",
    role: "CUSTOMER",
    phone: "+1 (555) 987-6543",
    createdAt: "2024-03-20",
    updatedAt: "2024-11-28",
    totalBookings: 5,
    totalSpent: 2890,
  },
  {
    id: "3",
    email: "michael@example.com",
    firstName: "Michael",
    lastName: "Brown",
    role: "CUSTOMER",
    phone: "+1 (555) 456-7890",
    createdAt: "2024-06-10",
    updatedAt: "2024-12-02",
    totalBookings: 12,
    totalSpent: 7650,
  },
]

export default function CustomersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerUser | null>(null)
  const [isViewOpen, setIsViewOpen] = useState(false)
  const [page, setPage] = useState(0)

  const columns = [
    {
      key: "customer",
      header: "Customer",
      render: (customer: CustomerUser) => (
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback className="bg-primary/10 text-primary">
              {customer.firstName[0]}
              {customer.lastName[0]}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium">
              {customer.firstName} {customer.lastName}
            </p>
            <p className="text-sm text-muted-foreground">{customer.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: "phone",
      header: "Phone",
      render: (customer: CustomerUser) => customer.phone || "-",
    },
    {
      key: "bookings",
      header: "Bookings",
      render: (customer: CustomerUser) => <span className="font-medium">{customer.totalBookings}</span>,
    },
    {
      key: "spent",
      header: "Total Spent",
      render: (customer: CustomerUser) => <span className="font-medium">${customer.totalSpent}</span>,
    },
    {
      key: "joined",
      header: "Joined",
      render: (customer: CustomerUser) => new Date(customer.createdAt).toLocaleDateString(),
    },
    {
      key: "actions",
      header: "",
      className: "w-12",
      render: (customer: CustomerUser) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              onClick={() => {
                setSelectedCustomer(customer)
                setIsViewOpen(true)
              }}
            >
              <Eye className="mr-2 h-4 w-4" />
              View Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Mail className="mr-2 h-4 w-4" />
              Send Email
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Calendar className="mr-2 h-4 w-4" />
              View Bookings
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader title="Customers" description="View and manage customer information" />

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search customers..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Customers Table */}
      <DataTable
        columns={columns}
        data={mockCustomers}
        page={page}
        totalPages={1}
        onPageChange={setPage}
        emptyMessage="No customers found"
      />

      {/* Customer Profile Dialog */}
      <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Customer Profile</DialogTitle>
            <DialogDescription>View customer details and history</DialogDescription>
          </DialogHeader>

          {selectedCustomer && (
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="bg-primary text-primary-foreground text-xl">
                    {selectedCustomer.firstName[0]}
                    {selectedCustomer.lastName[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-xl font-semibold">
                    {selectedCustomer.firstName} {selectedCustomer.lastName}
                  </h3>
                  <p className="text-muted-foreground">
                    Customer since {new Date(selectedCustomer.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="grid gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>{selectedCustomer.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{selectedCustomer.phone || "Not provided"}</span>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-2 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-3xl font-bold">{selectedCustomer.totalBookings}</p>
                      <p className="text-sm text-muted-foreground">Total Bookings</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-3xl font-bold">${selectedCustomer.totalSpent}</p>
                      <p className="text-sm text-muted-foreground">Total Spent</p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div className="flex gap-2">
                <Button className="flex-1">
                  <Mail className="mr-2 h-4 w-4" />
                  Send Email
                </Button>
                <Button variant="outline" className="flex-1 bg-transparent">
                  <Calendar className="mr-2 h-4 w-4" />
                  View Bookings
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
