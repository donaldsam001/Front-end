"use client"

import { useState } from "react"
import { PageHeader } from "@/components/ui/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Plane, Clock, Users, ArrowRight } from "lucide-react"

const searchResults = [
  {
    id: "1",
    number: "SW101",
    origin: { code: "JFK", city: "New York" },
    destination: { code: "LAX", city: "Los Angeles" },
    departure: "08:00",
    arrival: "11:30",
    duration: "5h 30m",
    aircraft: "Boeing 737-800",
    prices: { economy: 299, business: 599, first: 999 },
    seats: { economy: 120, business: 24, first: 8 },
  },
  {
    id: "2",
    number: "SW102",
    origin: { code: "JFK", city: "New York" },
    destination: { code: "LAX", city: "Los Angeles" },
    departure: "12:00",
    arrival: "15:30",
    duration: "5h 30m",
    aircraft: "Airbus A320",
    prices: { economy: 349, business: 649, first: 1099 },
    seats: { economy: 85, business: 18, first: 6 },
  },
  {
    id: "3",
    number: "SW103",
    origin: { code: "JFK", city: "New York" },
    destination: { code: "LAX", city: "Los Angeles" },
    departure: "18:00",
    arrival: "21:30",
    duration: "5h 30m",
    aircraft: "Boeing 737-800",
    prices: { economy: 279, business: 549, first: 949 },
    seats: { economy: 95, business: 20, first: 4 },
  },
]

export default function SearchPage() {
  const [tripType, setTripType] = useState("one-way")
  const [showResults, setShowResults] = useState(false)

  return (
    <div className="space-y-6">
      <PageHeader title="Search Flights" description="Find available flights for customers" />

      {/* Search Form */}
      <Card>
        <CardContent className="p-6">
          <div className="space-y-6">
            <RadioGroup value={tripType} onValueChange={setTripType} className="flex gap-4">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="one-way" id="one-way" />
                <Label htmlFor="one-way">One Way</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="round-trip" id="round-trip" />
                <Label htmlFor="round-trip">Round Trip</Label>
              </div>
            </RadioGroup>

            <div className="grid gap-4 md:grid-cols-6">
              <div className="space-y-2 md:col-span-1">
                <Label>From</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Origin" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="JFK">JFK - New York</SelectItem>
                    <SelectItem value="LAX">LAX - Los Angeles</SelectItem>
                    <SelectItem value="ORD">ORD - Chicago</SelectItem>
                    <SelectItem value="MIA">MIA - Miami</SelectItem>
                    <SelectItem value="SFO">SFO - San Francisco</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 md:col-span-1">
                <Label>To</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Destination" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="JFK">JFK - New York</SelectItem>
                    <SelectItem value="LAX">LAX - Los Angeles</SelectItem>
                    <SelectItem value="ORD">ORD - Chicago</SelectItem>
                    <SelectItem value="MIA">MIA - Miami</SelectItem>
                    <SelectItem value="SFO">SFO - San Francisco</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 md:col-span-1">
                <Label>Departure</Label>
                <Input type="date" />
              </div>
              {tripType === "round-trip" && (
                <div className="space-y-2 md:col-span-1">
                  <Label>Return</Label>
                  <Input type="date" />
                </div>
              )}
              <div className="space-y-2 md:col-span-1">
                <Label>Passengers</Label>
                <Select defaultValue="1">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                      <SelectItem key={n} value={String(n)}>
                        {n}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 md:col-span-1">
                <Label>Class</Label>
                <Select defaultValue="economy">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="economy">Economy</SelectItem>
                    <SelectItem value="business">Business</SelectItem>
                    <SelectItem value="first">First Class</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button onClick={() => setShowResults(true)}>
              <Search className="mr-2 h-4 w-4" />
              Search Flights
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Search Results */}
      {showResults && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">{searchResults.length} flights found</h3>

          {searchResults.map((flight) => (
            <Card key={flight.id} className="overflow-hidden">
              <CardContent className="p-0">
                <div className="flex flex-col lg:flex-row">
                  {/* Flight Info */}
                  <div className="flex-1 p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                          <Plane className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold">{flight.number}</p>
                          <p className="text-sm text-muted-foreground">{flight.aircraft}</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between">
                      <div className="text-center">
                        <p className="text-2xl font-bold">{flight.departure}</p>
                        <p className="font-medium">{flight.origin.code}</p>
                        <p className="text-sm text-muted-foreground">{flight.origin.city}</p>
                      </div>

                      <div className="flex-1 px-8">
                        <div className="flex items-center gap-2">
                          <div className="h-px flex-1 bg-border" />
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            {flight.duration}
                          </div>
                          <div className="h-px flex-1 bg-border" />
                        </div>
                        <div className="mt-1 flex justify-center">
                          <ArrowRight className="h-5 w-5 text-muted-foreground" />
                        </div>
                      </div>

                      <div className="text-center">
                        <p className="text-2xl font-bold">{flight.arrival}</p>
                        <p className="font-medium">{flight.destination.code}</p>
                        <p className="text-sm text-muted-foreground">{flight.destination.city}</p>
                      </div>
                    </div>
                  </div>

                  {/* Pricing */}
                  <div className="flex border-t lg:border-l lg:border-t-0">
                    {(["economy", "business", "first"] as const).map((cls) => (
                      <div
                        key={cls}
                        className="flex flex-1 flex-col items-center justify-center border-r p-4 last:border-r-0"
                      >
                        <p className="text-xs font-medium uppercase text-muted-foreground">{cls}</p>
                        <p className="text-xl font-bold">${flight.prices[cls]}</p>
                        <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                          <Users className="h-3 w-3" />
                          {flight.seats[cls]} left
                        </div>
                        <Button size="sm" className="mt-2 bg-transparent" variant="outline">
                          Select
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
