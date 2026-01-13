"use client"

import { useState } from "react"
import { PageHeader } from "@/components/ui/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Download, TrendingUp, TrendingDown } from "lucide-react"
import { XAxis, YAxis, CartesianGrid, ResponsiveContainer, Area, AreaChart } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const dailyData = [
  { date: "Dec 1", revenue: 42000, profit: 12600 },
  { date: "Dec 2", revenue: 38000, profit: 11400 },
  { date: "Dec 3", revenue: 45000, profit: 13500 },
]

const weeklyData = [
  { week: "Week 1", revenue: 285000, profit: 85500 },
  { week: "Week 2", revenue: 312000, profit: 93600 },
  { week: "Week 3", revenue: 298000, profit: 89400 },
  { week: "Week 4", revenue: 345000, profit: 103500 },
]

const monthlyData = [
  { month: "Jul", revenue: 185000, profit: 55500 },
  { month: "Aug", revenue: 210000, profit: 63000 },
  { month: "Sep", revenue: 228000, profit: 68400 },
  { month: "Oct", revenue: 245000, profit: 73500 },
  { month: "Nov", revenue: 268000, profit: 80400 },
  { month: "Dec", revenue: 295000, profit: 88500 },
]

const revenueBreakdown = [
  { category: "Flight Tickets", amount: 856000, percentage: 78.9, change: 12.5 },
  { category: "Seat Upgrades", amount: 124000, percentage: 11.4, change: 8.2 },
  { category: "Baggage Fees", amount: 68000, percentage: 6.3, change: -2.1 },
  { category: "In-flight Services", amount: 37000, percentage: 3.4, change: 15.8 },
]

export default function RevenuePage() {
  const [period, setPeriod] = useState("monthly")

  const chartData = period === "daily" ? dailyData : period === "weekly" ? weeklyData : monthlyData

  return (
    <div className="space-y-6">
      <PageHeader title="Revenue Reports" description="Detailed revenue analytics and trends">
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export Report
        </Button>
      </PageHeader>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Total Revenue (YTD)</p>
            <p className="text-3xl font-bold">$1,085,000</p>
            <p className="mt-1 flex items-center text-sm text-green-600">
              <TrendingUp className="mr-1 h-4 w-4" />
              +23.5% vs last year
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Net Profit (YTD)</p>
            <p className="text-3xl font-bold">$325,500</p>
            <p className="mt-1 flex items-center text-sm text-green-600">
              <TrendingUp className="mr-1 h-4 w-4" />
              +18.2% vs last year
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Avg. Ticket Price</p>
            <p className="text-3xl font-bold">$273</p>
            <p className="mt-1 flex items-center text-sm text-green-600">
              <TrendingUp className="mr-1 h-4 w-4" />
              +5.8% vs last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Refunds Issued</p>
            <p className="text-3xl font-bold">$42,300</p>
            <p className="mt-1 flex items-center text-sm text-red-600">
              <TrendingDown className="mr-1 h-4 w-4" />
              +12.4% vs last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Chart */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Revenue Trend</CardTitle>
            <CardDescription>Revenue and profit over time</CardDescription>
          </div>
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="daily">Daily</SelectItem>
              <SelectItem value="weekly">Weekly</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
            </SelectContent>
          </Select>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              revenue: { label: "Revenue", color: "hsl(var(--primary))" },
              profit: { label: "Profit", color: "hsl(142, 71%, 45%)" },
            }}
            className="h-[400px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis
                  dataKey={period === "daily" ? "date" : period === "weekly" ? "week" : "month"}
                  className="text-xs"
                />
                <YAxis className="text-xs" tickFormatter={(value) => `$${value / 1000}k`} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.2}
                />
                <Area
                  type="monotone"
                  dataKey="profit"
                  stroke="hsl(142, 71%, 45%)"
                  fill="hsl(142, 71%, 45%)"
                  fillOpacity={0.2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Revenue Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Revenue Breakdown</CardTitle>
          <CardDescription>Revenue by category this month</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {revenueBreakdown.map((item) => (
              <div key={item.category} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{item.category}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-muted-foreground">{item.percentage}%</span>
                    <span
                      className={`flex items-center text-sm ${item.change >= 0 ? "text-green-600" : "text-red-600"}`}
                    >
                      {item.change >= 0 ? (
                        <TrendingUp className="mr-1 h-3 w-3" />
                      ) : (
                        <TrendingDown className="mr-1 h-3 w-3" />
                      )}
                      {Math.abs(item.change)}%
                    </span>
                    <span className="font-semibold">${item.amount.toLocaleString()}</span>
                  </div>
                </div>
                <div className="h-2 w-full rounded-full bg-muted">
                  <div className="h-2 rounded-full bg-primary" style={{ width: `${item.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
