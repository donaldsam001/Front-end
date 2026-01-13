"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { StatCard } from "@/components/ui/stat-card"
import { PageHeader } from "@/components/ui/page-header"
import { Users, Plane, CreditCard, TrendingUp, UserPlus, AlertCircle } from "lucide-react"

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <PageHeader title="Admin Dashboard" description="System overview and management tools" />

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Users" value="12,847" change="+12% from last month" changeType="positive" icon={Users} />
        <StatCard title="Active Flights" value="234" change="+5 today" changeType="positive" icon={Plane} />
        <StatCard
          title="Total Revenue"
          value="$1.2M"
          change="+18% from last month"
          changeType="positive"
          icon={CreditCard}
        />
        <StatCard title="System Health" value="99.9%" change="Uptime" changeType="neutral" icon={TrendingUp} />
      </div>

      {/* Quick Stats */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserPlus className="h-5 w-5 text-primary" />
              New Registrations
            </CardTitle>
            <CardDescription>Users registered this week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { role: "Customers", count: 245, change: "+12%" },
                { role: "Sales Agents", count: 8, change: "+2" },
                { role: "Management", count: 2, change: "0" },
                { role: "Admins", count: 1, change: "0" },
              ].map((item) => (
                <div key={item.role} className="flex items-center justify-between rounded-lg bg-muted/50 p-3">
                  <span className="font-medium">{item.role}</span>
                  <div className="text-right">
                    <span className="font-bold">{item.count}</span>
                    <span className="ml-2 text-sm text-muted-foreground">({item.change})</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-primary" />
              System Alerts
            </CardTitle>
            <CardDescription>Recent system notifications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  title: "Database backup completed",
                  time: "2 hours ago",
                  type: "success",
                },
                {
                  title: "Payment gateway maintenance",
                  time: "Tomorrow 2:00 AM",
                  type: "warning",
                },
                {
                  title: "SSL certificate renewal",
                  time: "In 15 days",
                  type: "info",
                },
                {
                  title: "High traffic detected",
                  time: "1 hour ago",
                  type: "warning",
                },
              ].map((alert, index) => (
                <div key={index} className="flex items-start gap-3 rounded-lg bg-muted/50 p-3">
                  <div
                    className={`mt-1 h-2 w-2 rounded-full ${
                      alert.type === "success"
                        ? "bg-green-500"
                        : alert.type === "warning"
                          ? "bg-yellow-500"
                          : "bg-blue-500"
                    }`}
                  />
                  <div className="flex-1">
                    <p className="font-medium">{alert.title}</p>
                    <p className="text-sm text-muted-foreground">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
