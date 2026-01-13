"use client"

import { PageHeader } from "@/components/ui/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { StatCard } from "@/components/ui/stat-card"
import { Calendar, TrendingUp, Users, Percent } from "lucide-react"
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Pie, PieChart, Cell } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const bookingsByDay = [
  { day: "Mon", bookings: 145 },
  { day: "Tue", bookings: 132 },
  { day: "Wed", bookings: 158 },
  { day: "Thu", bookings: 167 },
  { day: "Fri", bookings: 198 },
  { day: "Sat", bookings: 212 },
  { day: "Sun", bookings: 178 },
]

const bookingsByClass = [
  { name: "Economy", value: 2850, color: "#0ea5e9" },
  { name: "Business", value: 890, color: "#22c55e" },
  { name: "First Class", value: 230, color: "#f59e0b" },
]

const bookingsByStatus = [
  { status: "Confirmed", count: 3245, percentage: 81.7 },
  { status: "Pending", count: 428, percentage: 10.8 },
  { status: "Cancelled", count: 189, percentage: 4.8 },
  { status: "Completed", count: 108, percentage: 2.7 },
]

export default function BookingStatsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Booking Statistics" description="Analytics and insights on bookings" />

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Bookings" value="3,970" change="+15% this month" changeType="positive" icon={Calendar} />
        <StatCard title="Conversion Rate" value="4.2%" change="+0.3% this week" changeType="positive" icon={Percent} />
        <StatCard title="Avg. Party Size" value="2.3" change="Same as last month" changeType="neutral" icon={Users} />
        <StatCard
          title="Revenue per Booking"
          value="$547"
          change="+8% this month"
          changeType="positive"
          icon={TrendingUp}
        />
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Bookings by Day</CardTitle>
            <CardDescription>Weekly booking distribution</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                bookings: { label: "Bookings", color: "hsl(var(--primary))" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={bookingsByDay}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="day" className="text-xs" />
                  <YAxis className="text-xs" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="bookings" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Bookings by Class</CardTitle>
            <CardDescription>Distribution by cabin class</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                economy: { label: "Economy", color: "#0ea5e9" },
                business: { label: "Business", color: "#22c55e" },
                first: { label: "First Class", color: "#f59e0b" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={bookingsByClass}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {bookingsByClass.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Booking Status */}
      <Card>
        <CardHeader>
          <CardTitle>Booking Status Overview</CardTitle>
          <CardDescription>Current status of all bookings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {bookingsByStatus.map((item) => (
              <div key={item.status} className="rounded-lg border p-4 text-center">
                <p className="text-3xl font-bold">{item.count.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">{item.status}</p>
                <p className="mt-2 text-sm font-medium text-primary">{item.percentage}%</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
