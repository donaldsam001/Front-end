"use client"

import type React from "react"

import { AuthGuard } from "@/components/auth/auth-guard"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { LayoutDashboard, BarChart3, Plane, Calendar, TrendingUp, FileText } from "lucide-react"

const managementNavItems = [
  { title: "Dashboard", href: "/management", icon: LayoutDashboard },
  { title: "Revenue Reports", href: "/management/revenue", icon: TrendingUp },
  { title: "Booking Stats", href: "/management/bookings", icon: BarChart3 },
  { title: "Flight Management", href: "/management/flights", icon: Plane },
  { title: "Schedule", href: "/management/schedule", icon: Calendar },
  { title: "Reports", href: "/management/reports", icon: FileText },
]

export default function ManagementLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthGuard allowedRoles={["MANAGEMENT", "ADMIN"]}>
      <DashboardLayout navItems={managementNavItems} title="Management Portal">
        {children}
      </DashboardLayout>
    </AuthGuard>
  )
}
