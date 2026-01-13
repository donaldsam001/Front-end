"use client"

import { useState } from "react"
import { PageHeader } from "@/components/ui/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Download, Filter } from "lucide-react"

const logs = [
  {
    id: "1",
    timestamp: "2025-12-03 14:32:15",
    level: "info",
    action: "USER_LOGIN",
    user: "admin@skyway.com",
    message: "User logged in successfully",
    ip: "192.168.1.100",
  },
  {
    id: "2",
    timestamp: "2025-12-03 14:30:45",
    level: "warning",
    action: "BOOKING_ATTEMPT",
    user: "customer@email.com",
    message: "Booking attempt failed - insufficient seats",
    ip: "203.0.113.50",
  },
  {
    id: "3",
    timestamp: "2025-12-03 14:28:20",
    level: "success",
    action: "PAYMENT_PROCESSED",
    user: "customer2@email.com",
    message: "Payment of $450.00 processed successfully",
    ip: "198.51.100.25",
  },
  {
    id: "4",
    timestamp: "2025-12-03 14:25:10",
    level: "error",
    action: "API_ERROR",
    user: "system",
    message: "Payment gateway timeout - retrying",
    ip: "localhost",
  },
  {
    id: "5",
    timestamp: "2025-12-03 14:22:00",
    level: "info",
    action: "FLIGHT_UPDATED",
    user: "manager@skyway.com",
    message: "Flight SK123 status updated to DELAYED",
    ip: "192.168.1.105",
  },
  {
    id: "6",
    timestamp: "2025-12-03 14:20:30",
    level: "success",
    action: "BOOKING_CREATED",
    user: "agent@skyway.com",
    message: "New booking SW-789456 created",
    ip: "192.168.1.110",
  },
]

const levelColors: Record<string, string> = {
  info: "bg-blue-100 text-blue-800",
  warning: "bg-yellow-100 text-yellow-800",
  error: "bg-red-100 text-red-800",
  success: "bg-green-100 text-green-800",
}

export default function LogsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [levelFilter, setLevelFilter] = useState("all")

  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      log.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesLevel = levelFilter === "all" || log.level === levelFilter
    return matchesSearch && matchesLevel
  })

  return (
    <div className="space-y-6">
      <PageHeader title="Activity Logs" description="View system activity and audit trail">
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export Logs
        </Button>
      </PageHeader>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search logs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={levelFilter} onValueChange={setLevelFilter}>
          <SelectTrigger className="w-40">
            <Filter className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Filter level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Levels</SelectItem>
            <SelectItem value="info">Info</SelectItem>
            <SelectItem value="warning">Warning</SelectItem>
            <SelectItem value="error">Error</SelectItem>
            <SelectItem value="success">Success</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Logs */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Showing {filteredLogs.length} log entries</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredLogs.map((log) => (
              <div
                key={log.id}
                className="flex flex-col gap-2 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={levelColors[log.level]}>
                      {log.level.toUpperCase()}
                    </Badge>
                    <span className="font-mono text-sm text-muted-foreground">{log.action}</span>
                  </div>
                  <p className="text-sm">{log.message}</p>
                  <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                    <span>User: {log.user}</span>
                    <span>IP: {log.ip}</span>
                  </div>
                </div>
                <div className="text-right text-sm text-muted-foreground">{log.timestamp}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
