"use client"

import type React from "react"

import { AuthGuard } from "@/components/auth/auth-guard"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { LayoutDashboard, PlusCircle, ClipboardList, Users, MessageSquare, Search } from "lucide-react"

const salesNavItems = [
  { title: "Dashboard", href: "/sales", icon: LayoutDashboard },
  { title: "New Booking", href: "/sales/new-booking", icon: PlusCircle },
  { title: "Reservations", href: "/sales/reservations", icon: ClipboardList },
  { title: "Customers", href: "/sales/customers", icon: Users },
  { title: "Search Flights", href: "/sales/search", icon: Search },
  { title: "Support", href: "/sales/support", icon: MessageSquare },
]

export default function SalesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthGuard allowedRoles={["SALES_AGENT", "MANAGEMENT", "ADMIN"]}>
      <DashboardLayout navItems={salesNavItems} title="Sales Agent Portal">
        {children}
      </DashboardLayout>
    </AuthGuard>
  )
}
