"use client"

import type React from "react"

import { AuthGuard } from "@/components/auth/auth-guard"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { LayoutDashboard, Users, Settings, Shield, Database, Activity } from "lucide-react"

const adminNavItems = [
  { title: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { title: "User Management", href: "/admin/users", icon: Users },
  { title: "Role Management", href: "/admin/roles", icon: Shield },
  { title: "System Config", href: "/admin/config", icon: Settings },
  { title: "Database", href: "/admin/database", icon: Database },
  { title: "Activity Logs", href: "/admin/logs", icon: Activity },
]

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthGuard allowedRoles={["ADMIN"]}>
      <DashboardLayout navItems={adminNavItems} title="Admin Portal">
        {children}
      </DashboardLayout>
    </AuthGuard>
  )
}
