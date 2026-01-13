"use client"

import { useState } from "react"
import { PageHeader } from "@/components/ui/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, MessageSquare, AlertCircle, CheckCircle, Clock } from "lucide-react"

const tickets = [
  {
    id: "TK-001",
    customer: "John Smith",
    subject: "Unable to check in online",
    status: "open",
    priority: "high",
    created: "2 hours ago",
  },
  {
    id: "TK-002",
    customer: "Emily Johnson",
    subject: "Request for seat change",
    status: "in-progress",
    priority: "medium",
    created: "5 hours ago",
  },
  {
    id: "TK-003",
    customer: "Michael Brown",
    subject: "Baggage allowance question",
    status: "resolved",
    priority: "low",
    created: "1 day ago",
  },
  {
    id: "TK-004",
    customer: "Sarah Davis",
    subject: "Flight cancellation refund",
    status: "open",
    priority: "high",
    created: "3 hours ago",
  },
]

const statusColors: Record<string, string> = {
  open: "bg-yellow-100 text-yellow-800",
  "in-progress": "bg-blue-100 text-blue-800",
  resolved: "bg-green-100 text-green-800",
}

const priorityColors: Record<string, string> = {
  high: "bg-red-100 text-red-800",
  medium: "bg-orange-100 text-orange-800",
  low: "bg-gray-100 text-gray-800",
}

export default function SupportPage() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="space-y-6">
      <PageHeader title="Customer Support" description="Manage support tickets and assist customers" />

      <Tabs defaultValue="tickets" className="space-y-6">
        <TabsList>
          <TabsTrigger value="tickets">Support Tickets</TabsTrigger>
          <TabsTrigger value="lookup">Booking Lookup</TabsTrigger>
          <TabsTrigger value="quick">Quick Actions</TabsTrigger>
        </TabsList>

        <TabsContent value="tickets">
          {/* Stats */}
          <div className="mb-6 grid gap-4 md:grid-cols-4">
            <Card>
              <CardContent className="flex items-center gap-4 p-4">
                <div className="rounded-lg bg-yellow-100 p-3">
                  <AlertCircle className="h-5 w-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">8</p>
                  <p className="text-sm text-muted-foreground">Open</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center gap-4 p-4">
                <div className="rounded-lg bg-blue-100 p-3">
                  <Clock className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">5</p>
                  <p className="text-sm text-muted-foreground">In Progress</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center gap-4 p-4">
                <div className="rounded-lg bg-green-100 p-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">45</p>
                  <p className="text-sm text-muted-foreground">Resolved Today</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center gap-4 p-4">
                <div className="rounded-lg bg-purple-100 p-3">
                  <MessageSquare className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">12m</p>
                  <p className="text-sm text-muted-foreground">Avg Response</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Search */}
          <div className="relative mb-6 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search tickets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          {/* Tickets List */}
          <Card>
            <CardContent className="p-0">
              <div className="divide-y">
                {tickets.map((ticket) => (
                  <div key={ticket.id} className="flex items-center justify-between p-4 hover:bg-muted/50">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm text-muted-foreground">{ticket.id}</span>
                        <Badge variant="outline" className={statusColors[ticket.status]}>
                          {ticket.status}
                        </Badge>
                        <Badge variant="outline" className={priorityColors[ticket.priority]}>
                          {ticket.priority}
                        </Badge>
                      </div>
                      <p className="font-medium">{ticket.subject}</p>
                      <p className="text-sm text-muted-foreground">
                        {ticket.customer} • {ticket.created}
                      </p>
                    </div>
                    <Button variant="outline" size="sm">
                      Open Ticket
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="lookup">
          <Card>
            <CardHeader>
              <CardTitle>Booking Lookup</CardTitle>
              <CardDescription>Search for a booking by reference number or customer details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Booking Reference</Label>
                  <Input placeholder="e.g., SW-123456" />
                </div>
                <div className="space-y-2">
                  <Label>Customer Email</Label>
                  <Input type="email" placeholder="customer@example.com" />
                </div>
              </div>
              <Button>
                <Search className="mr-2 h-4 w-4" />
                Search Booking
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="quick">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Send Flight Update</CardTitle>
                <CardDescription>Notify customers about flight changes</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Flight Number</Label>
                  <Input placeholder="e.g., SW101" />
                </div>
                <div className="space-y-2">
                  <Label>Update Type</Label>
                  <Input placeholder="e.g., Delay, Gate Change" />
                </div>
                <div className="space-y-2">
                  <Label>Message</Label>
                  <Textarea placeholder="Enter message to customers..." />
                </div>
                <Button className="w-full">Send Update</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Process Refund</CardTitle>
                <CardDescription>Issue refund for a cancelled booking</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Booking Reference</Label>
                  <Input placeholder="e.g., SW-123456" />
                </div>
                <div className="space-y-2">
                  <Label>Refund Amount ($)</Label>
                  <Input type="number" placeholder="0.00" />
                </div>
                <div className="space-y-2">
                  <Label>Reason</Label>
                  <Textarea placeholder="Enter refund reason..." />
                </div>
                <Button className="w-full">Process Refund</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
