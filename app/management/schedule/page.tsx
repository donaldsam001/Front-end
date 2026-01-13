"use client"

import { useState } from "react"
import { PageHeader } from "@/components/ui/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight, Plane } from "lucide-react"

const scheduleData = [
  {
    time: "06:00",
    flights: [
      { number: "SW101", route: "JFK → LAX", status: "SCHEDULED" },
      { number: "SW102", route: "ORD → MIA", status: "SCHEDULED" },
    ],
  },
  {
    time: "08:00",
    flights: [
      { number: "SW201", route: "LAX → SFO", status: "BOARDING" },
      { number: "SW202", route: "MIA → ATL", status: "SCHEDULED" },
      { number: "SW203", route: "DEN → SEA", status: "SCHEDULED" },
    ],
  },
  {
    time: "10:00",
    flights: [
      { number: "SW301", route: "SFO → JFK", status: "DELAYED" },
      { number: "SW302", route: "ATL → DFW", status: "DEPARTED" },
    ],
  },
  {
    time: "12:00",
    flights: [
      { number: "SW401", route: "DFW → PHX", status: "SCHEDULED" },
      { number: "SW402", route: "SEA → LAX", status: "SCHEDULED" },
      { number: "SW403", route: "BOS → ORD", status: "SCHEDULED" },
    ],
  },
  {
    time: "14:00",
    flights: [
      { number: "SW501", route: "PHX → DEN", status: "SCHEDULED" },
      { number: "SW502", route: "JFK → MIA", status: "SCHEDULED" },
    ],
  },
  {
    time: "16:00",
    flights: [
      { number: "SW601", route: "LAX → JFK", status: "SCHEDULED" },
      { number: "SW602", route: "ORD → LAX", status: "SCHEDULED" },
      { number: "SW603", route: "MIA → BOS", status: "SCHEDULED" },
    ],
  },
]

const statusColors: Record<string, string> = {
  SCHEDULED: "bg-sky-100 text-sky-800",
  BOARDING: "bg-indigo-100 text-indigo-800",
  DELAYED: "bg-amber-100 text-amber-800",
  DEPARTED: "bg-purple-100 text-purple-800",
  ARRIVED: "bg-emerald-100 text-emerald-800",
  CANCELLED: "bg-red-100 text-red-800",
}

export default function SchedulePage() {
  const [selectedDate, setSelectedDate] = useState(new Date())

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const changeDate = (days: number) => {
    const newDate = new Date(selectedDate)
    newDate.setDate(newDate.getDate() + days)
    setSelectedDate(newDate)
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Flight Schedule" description="Daily flight schedule overview" />

      {/* Date Navigation */}
      <Card>
        <CardContent className="flex items-center justify-between p-4">
          <Button variant="outline" size="icon" onClick={() => changeDate(-1)}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="text-center">
            <p className="text-lg font-semibold">{formatDate(selectedDate)}</p>
            <p className="text-sm text-muted-foreground">
              {scheduleData.reduce((acc, slot) => acc + slot.flights.length, 0)} flights scheduled
            </p>
          </div>
          <Button variant="outline" size="icon" onClick={() => changeDate(1)}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </CardContent>
      </Card>

      {/* Schedule Grid */}
      <div className="space-y-4">
        {scheduleData.map((slot) => (
          <Card key={slot.time}>
            <CardHeader className="py-3">
              <CardTitle className="text-lg">{slot.time}</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {slot.flights.map((flight) => (
                  <div key={flight.number} className="flex items-center justify-between rounded-lg border p-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <Plane className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{flight.number}</p>
                        <p className="text-sm text-muted-foreground">{flight.route}</p>
                      </div>
                    </div>
                    <Badge variant="outline" className={statusColors[flight.status]}>
                      {flight.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
