"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { StatCard } from "@/components/ui/stat-card"
import { PageHeader } from "@/components/ui/page-header"
import { Button } from "@/components/ui/button"
import { DollarSign, Plane, Users, TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { Line, LineChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Bar, BarChart } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const revenueData = [
  { month: "Jan", revenue: 125000, bookings: 450 },
  { month: "Feb", revenue: 142000, bookings: 520 },
  { month: "Mar", revenue: 168000, bookings: 610 },
  { month: "Apr", revenue: 195000, bookings: 720 },
  { month: "May", revenue: 210000, bookings: 780 },
  { month: "Jun", revenue: 245000, bookings: 890 },
]

const flightStats = [
  { route: "NYC - LAX", flights: 156, revenue: 85000, occupancy: 92 },
  { route: "LAX - CHI", flights: 134, revenue: 72000, occupancy: 88 },
  { route: "NYC - MIA", flights: 128, revenue: 68000, occupancy: 95 },
  { route: "SFO - SEA", flights: 98, revenue: 52000, occupancy: 84 },
  { route: "CHI - DEN", flights: 87, revenue: 45000, occupancy: 79 },
]

export default function ManagementDashboard() {
  return (
    <div className="space-y-6">
      <PageHeader title="Management Dashboard" description="Overview of revenue and operations">
        <Button>Download Report</Button>
      </PageHeader>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value="$1,085,000"
          change="+23% from last month"
          changeType="positive"
          icon={DollarSign}
        />
        <StatCard
          title="Total Bookings"
          value="3,970"
          change="+15% from last month"
          changeType="positive"
          icon={TrendingUp}
        />
        <StatCard title="Active Flights" value="234" change="+12 this week" changeType="positive" icon={Plane} />
        <StatCard
          title="Avg Occupancy"
          value="87.6%"
          change="+2.3% from last month"
          changeType="positive"
          icon={Users}
        />
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
            <CardDescription>Monthly revenue over the past 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                revenue: { label: "Revenue", color: "hsl(var(--primary))" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis className="text-xs" tickFormatter={(value) => `$${value / 1000}k`} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    dot={{ fill: "hsl(var(--primary))" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Booking Volume</CardTitle>
            <CardDescription>Monthly bookings over the past 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                bookings: { label: "Bookings", color: "hsl(var(--chart-2))" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis className="text-xs" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="bookings" fill="hsl(142, 71%, 45%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Top Routes */}
      <Card>
        <CardHeader>
          <CardTitle>Top Performing Routes</CardTitle>
          <CardDescription>Routes by revenue and occupancy this month</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {flightStats.map((route, index) => (
              <div key={route.route} className="flex items-center justify-between rounded-lg border p-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-bold text-primary">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium">{route.route}</p>
                    <p className="text-sm text-muted-foreground">{route.flights} flights this month</p>
                  </div>
                </div>
                <div className="flex items-center gap-8">
                  <div className="text-right">
                    <p className="font-medium">${route.revenue.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">Revenue</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1">
                      <span className="font-medium">{route.occupancy}%</span>
                      {route.occupancy >= 90 ? (
                        <ArrowUpRight className="h-4 w-4 text-green-500" />
                      ) : (
                        <ArrowDownRight className="h-4 w-4 text-yellow-500" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">Occupancy</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
