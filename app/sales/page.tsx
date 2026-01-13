"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { StatCard } from "@/components/ui/stat-card"
import { PageHeader } from "@/components/ui/page-header"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/ui/status-badge"
import { Calendar, DollarSign, Clock, CheckCircle, Plus, ArrowRight } from "lucide-react"

const recentBookings = [
  {
    id: "SW-123456",
    customer: "John Smith",
    route: "JFK → LAX",
    date: "Dec 5, 2025",
    amount: "$450",
    status: "CONFIRMED" as const,
  },
  {
    id: "SW-123457",
    customer: "Emily Johnson",
    route: "ORD → MIA",
    date: "Dec 6, 2025",
    amount: "$320",
    status: "PENDING" as const,
  },
  {
    id: "SW-123458",
    customer: "Michael Brown",
    route: "LAX → SFO",
    date: "Dec 7, 2025",
    amount: "$180",
    status: "CONFIRMED" as const,
  },
  {
    id: "SW-123459",
    customer: "Sarah Davis",
    route: "MIA → ATL",
    date: "Dec 8, 2025",
    amount: "$275",
    status: "PENDING" as const,
  },
]

const pendingTasks = [
  { task: "Follow up with John Smith about seat upgrade", priority: "high" },
  { task: "Process refund request #RF-456", priority: "high" },
  { task: "Confirm group booking for ABC Corp", priority: "medium" },
  { task: "Update customer contact info", priority: "low" },
]

export default function SalesDashboard() {
  return (
    <div className="space-y-6">
      <PageHeader title="Sales Dashboard" description="Manage bookings and customer support">
        <Link href="/sales/new-booking">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Booking
          </Button>
        </Link>
      </PageHeader>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Today's Bookings"
          value="12"
          change="+3 from yesterday"
          changeType="positive"
          icon={Calendar}
        />
        <StatCard
          title="Today's Revenue"
          value="$4,280"
          change="+15% from yesterday"
          changeType="positive"
          icon={DollarSign}
        />
        <StatCard title="Pending" value="8" change="Awaiting confirmation" changeType="neutral" icon={Clock} />
        <StatCard title="Completed" value="156" change="This month" changeType="positive" icon={CheckCircle} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Bookings */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Bookings</CardTitle>
              <CardDescription>Your latest booking activity</CardDescription>
            </div>
            <Link href="/sales/reservations">
              <Button variant="ghost" size="sm">
                View all
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentBookings.map((booking) => (
                <div key={booking.id} className="flex items-center justify-between rounded-lg border p-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{booking.id}</p>
                      <StatusBadge status={booking.status} />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {booking.customer} • {booking.route}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{booking.amount}</p>
                    <p className="text-sm text-muted-foreground">{booking.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Tasks */}
        <Card>
          <CardHeader>
            <CardTitle>Pending Tasks</CardTitle>
            <CardDescription>Tasks requiring your attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingTasks.map((item, index) => (
                <div key={index} className="flex items-start gap-3 rounded-lg border p-3">
                  <div
                    className={`mt-1 h-2 w-2 rounded-full ${
                      item.priority === "high"
                        ? "bg-red-500"
                        : item.priority === "medium"
                          ? "bg-yellow-500"
                          : "bg-green-500"
                    }`}
                  />
                  <div className="flex-1">
                    <p className="text-sm">{item.task}</p>
                  </div>
                  <Button variant="ghost" size="sm">
                    Complete
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common tasks and shortcuts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link href="/sales/new-booking">
              <Button variant="outline" className="h-auto w-full flex-col gap-2 p-4 bg-transparent">
                <Plus className="h-6 w-6" />
                <span>New Booking</span>
              </Button>
            </Link>
            <Link href="/sales/search">
              <Button variant="outline" className="h-auto w-full flex-col gap-2 p-4 bg-transparent">
                <Calendar className="h-6 w-6" />
                <span>Search Flights</span>
              </Button>
            </Link>
            <Link href="/sales/reservations">
              <Button variant="outline" className="h-auto w-full flex-col gap-2 p-4 bg-transparent">
                <Clock className="h-6 w-6" />
                <span>Manage Reservations</span>
              </Button>
            </Link>
            <Link href="/sales/support">
              <Button variant="outline" className="h-auto w-full flex-col gap-2 p-4 bg-transparent">
                <CheckCircle className="h-6 w-6" />
                <span>Customer Support</span>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
