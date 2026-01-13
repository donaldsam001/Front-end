"use client"

import { useState } from "react"
import { PageHeader } from "@/components/ui/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Shield, Users, Plane, CreditCard, BarChart, Settings } from "lucide-react"

const roles = [
  {
    id: "admin",
    name: "Admin",
    description: "Full system access with all permissions",
    userCount: 3,
    color: "bg-red-100 text-red-800",
    icon: Shield,
  },
  {
    id: "management",
    name: "Management",
    description: "Access to reports, analytics, and flight management",
    userCount: 8,
    color: "bg-purple-100 text-purple-800",
    icon: BarChart,
  },
  {
    id: "sales_agent",
    name: "Sales Agent",
    description: "Create and manage bookings, customer support",
    userCount: 45,
    color: "bg-blue-100 text-blue-800",
    icon: Users,
  },
  {
    id: "customer",
    name: "Customer",
    description: "Search flights, book tickets, view history",
    userCount: 12500,
    color: "bg-green-100 text-green-800",
    icon: Plane,
  },
]

const permissions = [
  { id: "users.view", name: "View Users", category: "Users" },
  { id: "users.create", name: "Create Users", category: "Users" },
  { id: "users.edit", name: "Edit Users", category: "Users" },
  { id: "users.delete", name: "Delete Users", category: "Users" },
  { id: "flights.view", name: "View Flights", category: "Flights" },
  { id: "flights.create", name: "Create Flights", category: "Flights" },
  { id: "flights.edit", name: "Edit Flights", category: "Flights" },
  { id: "flights.delete", name: "Delete Flights", category: "Flights" },
  { id: "bookings.view", name: "View Bookings", category: "Bookings" },
  { id: "bookings.create", name: "Create Bookings", category: "Bookings" },
  { id: "bookings.edit", name: "Edit Bookings", category: "Bookings" },
  { id: "bookings.cancel", name: "Cancel Bookings", category: "Bookings" },
  { id: "reports.view", name: "View Reports", category: "Reports" },
  { id: "reports.export", name: "Export Reports", category: "Reports" },
  { id: "settings.view", name: "View Settings", category: "Settings" },
  { id: "settings.edit", name: "Edit Settings", category: "Settings" },
]

const rolePermissions: Record<string, string[]> = {
  admin: permissions.map((p) => p.id),
  management: [
    "users.view",
    "flights.view",
    "flights.create",
    "flights.edit",
    "bookings.view",
    "bookings.edit",
    "reports.view",
    "reports.export",
  ],
  sales_agent: ["flights.view", "bookings.view", "bookings.create", "bookings.edit", "bookings.cancel"],
  customer: ["flights.view", "bookings.view", "bookings.create"],
}

export default function RolesPage() {
  const [selectedRole, setSelectedRole] = useState("admin")

  const groupedPermissions = permissions.reduce(
    (acc, perm) => {
      if (!acc[perm.category]) acc[perm.category] = []
      acc[perm.category].push(perm)
      return acc
    },
    {} as Record<string, typeof permissions>,
  )

  return (
    <div className="space-y-6">
      <PageHeader title="Role Management" description="Configure roles and permissions" />

      {/* Roles Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {roles.map((role) => (
          <Card
            key={role.id}
            className={`cursor-pointer transition-all ${
              selectedRole === role.id ? "ring-2 ring-primary" : "hover:shadow-md"
            }`}
            onClick={() => setSelectedRole(role.id)}
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className={`rounded-lg p-2 ${role.color.replace("text-", "bg-").replace("-800", "-100")}`}>
                  <role.icon className={`h-5 w-5 ${role.color.split(" ")[1]}`} />
                </div>
                <Badge variant="outline" className={role.color}>
                  {role.userCount.toLocaleString()}
                </Badge>
              </div>
              <h3 className="mt-3 font-semibold">{role.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{role.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Permissions */}
      <Card>
        <CardHeader>
          <CardTitle>Permissions for {roles.find((r) => r.id === selectedRole)?.name}</CardTitle>
          <CardDescription>Configure what actions this role can perform</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {Object.entries(groupedPermissions).map(([category, perms]) => (
              <div key={category}>
                <h4 className="mb-3 flex items-center gap-2 font-medium">
                  {category === "Users" && <Users className="h-4 w-4" />}
                  {category === "Flights" && <Plane className="h-4 w-4" />}
                  {category === "Bookings" && <CreditCard className="h-4 w-4" />}
                  {category === "Reports" && <BarChart className="h-4 w-4" />}
                  {category === "Settings" && <Settings className="h-4 w-4" />}
                  {category}
                </h4>
                <div className="grid gap-3 sm:grid-cols-2">
                  {perms.map((perm) => (
                    <div key={perm.id} className="flex items-center justify-between rounded-lg bg-muted/50 p-3">
                      <span className="text-sm">{perm.name}</span>
                      <Switch
                        checked={rolePermissions[selectedRole]?.includes(perm.id)}
                        disabled={selectedRole === "admin"}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-end gap-2">
            <Button variant="outline">Reset to Default</Button>
            <Button>Save Changes</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
