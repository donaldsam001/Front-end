import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type Status =
  | "PENDING"
  | "CONFIRMED"
  | "CANCELLED"
  | "COMPLETED"
  | "PAID"
  | "REFUNDED"
  | "FAILED"
  | "SCHEDULED"
  | "DELAYED"
  | "BOARDING"
  | "DEPARTED"
  | "ARRIVED"

interface StatusBadgeProps {
  status: Status
  className?: string
}

const statusStyles: Record<Status, string> = {
  PENDING: "bg-yellow-100 text-yellow-800 border-yellow-200",
  CONFIRMED: "bg-green-100 text-green-800 border-green-200",
  CANCELLED: "bg-red-100 text-red-800 border-red-200",
  COMPLETED: "bg-blue-100 text-blue-800 border-blue-200",
  PAID: "bg-green-100 text-green-800 border-green-200",
  REFUNDED: "bg-orange-100 text-orange-800 border-orange-200",
  FAILED: "bg-red-100 text-red-800 border-red-200",
  SCHEDULED: "bg-sky-100 text-sky-800 border-sky-200",
  DELAYED: "bg-amber-100 text-amber-800 border-amber-200",
  BOARDING: "bg-indigo-100 text-indigo-800 border-indigo-200",
  DEPARTED: "bg-purple-100 text-purple-800 border-purple-200",
  ARRIVED: "bg-emerald-100 text-emerald-800 border-emerald-200",
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <Badge variant="outline" className={cn("font-medium", statusStyles[status], className)}>
      {status}
    </Badge>
  )
}
