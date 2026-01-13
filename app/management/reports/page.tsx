"use client"

import { PageHeader } from "@/components/ui/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileText, Download, Calendar, TrendingUp, Users, Plane } from "lucide-react"

const reports = [
  {
    id: "1",
    name: "Monthly Revenue Report",
    description: "Comprehensive revenue analysis by route, class, and time",
    icon: TrendingUp,
    lastGenerated: "Dec 1, 2025",
    format: "PDF",
  },
  {
    id: "2",
    name: "Booking Statistics",
    description: "Detailed booking patterns and conversion metrics",
    icon: Calendar,
    lastGenerated: "Dec 1, 2025",
    format: "XLSX",
  },
  {
    id: "3",
    name: "Customer Analytics",
    description: "Customer demographics, preferences, and loyalty data",
    icon: Users,
    lastGenerated: "Nov 30, 2025",
    format: "PDF",
  },
  {
    id: "4",
    name: "Flight Performance",
    description: "On-time performance, occupancy rates, and route analysis",
    icon: Plane,
    lastGenerated: "Dec 1, 2025",
    format: "PDF",
  },
  {
    id: "5",
    name: "Financial Summary",
    description: "Profit & loss, operational costs, and financial projections",
    icon: FileText,
    lastGenerated: "Nov 28, 2025",
    format: "XLSX",
  },
]

const recentReports = [
  {
    name: "November 2025 Revenue Report",
    date: "Nov 30, 2025",
    size: "2.4 MB",
    format: "PDF",
  },
  {
    name: "Q3 2025 Performance Summary",
    date: "Oct 15, 2025",
    size: "5.1 MB",
    format: "PDF",
  },
  {
    name: "Customer Satisfaction Survey Results",
    date: "Oct 10, 2025",
    size: "1.8 MB",
    format: "XLSX",
  },
]

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Reports" description="Generate and download reports" />

      {/* Report Templates */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {reports.map((report) => (
          <Card key={report.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <report.icon className="h-5 w-5 text-primary" />
                </div>
                <Badge variant="outline">{report.format}</Badge>
              </div>
              <CardTitle className="mt-4">{report.name}</CardTitle>
              <CardDescription>{report.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Last: {report.lastGenerated}</p>
                <Button size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Generate
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Custom Report */}
      <Card>
        <CardHeader>
          <CardTitle>Custom Report</CardTitle>
          <CardDescription>Generate a custom report with specific parameters</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Report Type</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="revenue">Revenue</SelectItem>
                  <SelectItem value="bookings">Bookings</SelectItem>
                  <SelectItem value="flights">Flights</SelectItem>
                  <SelectItem value="customers">Customers</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Date Range</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7d">Last 7 days</SelectItem>
                  <SelectItem value="30d">Last 30 days</SelectItem>
                  <SelectItem value="90d">Last 90 days</SelectItem>
                  <SelectItem value="custom">Custom range</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Format</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select format" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pdf">PDF</SelectItem>
                  <SelectItem value="xlsx">Excel (XLSX)</SelectItem>
                  <SelectItem value="csv">CSV</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button className="w-full">Generate Report</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Reports */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Reports</CardTitle>
          <CardDescription>Previously generated reports</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentReports.map((report, index) => (
              <div key={index} className="flex items-center justify-between rounded-lg border p-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                    <FileText className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-medium">{report.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {report.date} • {report.size}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{report.format}</Badge>
                  <Button variant="ghost" size="icon">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
