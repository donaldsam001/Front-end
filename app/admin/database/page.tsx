"use client"

import { PageHeader } from "@/components/ui/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Database, HardDrive, RefreshCw, Download, Clock, CheckCircle } from "lucide-react"

export default function DatabasePage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Database Management" description="Monitor and manage database operations" />

      {/* Database Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-primary/10 p-3">
                <Database className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Database Size</p>
                <p className="text-2xl font-bold">2.4 GB</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-green-100 p-3">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <p className="text-2xl font-bold">Healthy</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-blue-100 p-3">
                <Clock className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Last Backup</p>
                <p className="text-2xl font-bold">2h ago</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tables */}
      <Card>
        <CardHeader>
          <CardTitle>Database Tables</CardTitle>
          <CardDescription>Overview of all database tables</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { name: "users", rows: 12847, size: "45 MB", status: "healthy" },
              { name: "flights", rows: 8234, size: "128 MB", status: "healthy" },
              {
                name: "bookings",
                rows: 156789,
                size: "512 MB",
                status: "healthy",
              },
              {
                name: "passengers",
                rows: 234567,
                size: "320 MB",
                status: "healthy",
              },
              {
                name: "payments",
                rows: 145678,
                size: "256 MB",
                status: "healthy",
              },
              { name: "seats", rows: 89234, size: "64 MB", status: "healthy" },
            ].map((table) => (
              <div key={table.name} className="flex items-center justify-between rounded-lg border p-4">
                <div className="flex items-center gap-4">
                  <HardDrive className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{table.name}</p>
                    <p className="text-sm text-muted-foreground">{table.rows.toLocaleString()} rows</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-muted-foreground">{table.size}</span>
                  <Badge variant="outline" className="bg-green-100 text-green-800">
                    {table.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Backups */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Backups</CardTitle>
            <CardDescription>Manage database backups</CardDescription>
          </div>
          <Button>
            <RefreshCw className="mr-2 h-4 w-4" />
            Create Backup
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                date: "Dec 3, 2025 10:00 AM",
                size: "2.4 GB",
                status: "completed",
              },
              {
                date: "Dec 2, 2025 10:00 AM",
                size: "2.3 GB",
                status: "completed",
              },
              {
                date: "Dec 1, 2025 10:00 AM",
                size: "2.3 GB",
                status: "completed",
              },
              {
                date: "Nov 30, 2025 10:00 AM",
                size: "2.2 GB",
                status: "completed",
              },
            ].map((backup, index) => (
              <div key={index} className="flex items-center justify-between rounded-lg border p-4">
                <div>
                  <p className="font-medium">{backup.date}</p>
                  <p className="text-sm text-muted-foreground">{backup.size}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-green-100 text-green-800">
                    {backup.status}
                  </Badge>
                  <Button variant="ghost" size="icon">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Storage */}
      <Card>
        <CardHeader>
          <CardTitle>Storage Usage</CardTitle>
          <CardDescription>Database storage allocation</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <div className="mb-2 flex justify-between text-sm">
              <span>Used: 2.4 GB</span>
              <span>Total: 10 GB</span>
            </div>
            <Progress value={24} />
          </div>
          <p className="text-sm text-muted-foreground">7.6 GB available. Consider upgrading if storage exceeds 80%.</p>
        </CardContent>
      </Card>
    </div>
  )
}
