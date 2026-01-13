"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { PageHeader } from "@/components/ui/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { Search, Plane, Users, CreditCard, Check } from "lucide-react"

const steps = [
  { id: 1, title: "Customer", icon: Users },
  { id: 2, title: "Flight", icon: Plane },
  { id: 3, title: "Passengers", icon: Users },
  { id: 4, title: "Payment", icon: CreditCard },
]

const mockFlights = [
  {
    id: "1",
    number: "SW101",
    route: "JFK → LAX",
    departure: "08:00",
    arrival: "11:30",
    duration: "5h 30m",
    price: 299,
    seats: 45,
  },
  {
    id: "2",
    number: "SW102",
    route: "JFK → LAX",
    departure: "12:00",
    arrival: "15:30",
    duration: "5h 30m",
    price: 349,
    seats: 23,
  },
  {
    id: "3",
    number: "SW103",
    route: "JFK → LAX",
    departure: "18:00",
    arrival: "21:30",
    duration: "5h 30m",
    price: 279,
    seats: 67,
  },
]

export default function NewBookingPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedFlight, setSelectedFlight] = useState<string | null>(null)
  const [passengerCount, setPassengerCount] = useState(1)

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Create New Booking" description="Book a flight for a customer" />

      {/* Progress Steps */}
      <div className="flex items-center justify-center">
        <div className="flex items-center gap-4">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${
                    currentStep > step.id
                      ? "bg-primary text-primary-foreground"
                      : currentStep === step.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {currentStep > step.id ? <Check className="h-5 w-5" /> : <step.icon className="h-5 w-5" />}
                </div>
                <span className={`font-medium ${currentStep >= step.id ? "text-foreground" : "text-muted-foreground"}`}>
                  {step.title}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div className={`h-0.5 w-12 ${currentStep > step.id ? "bg-primary" : "bg-muted"}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <Card>
        <CardContent className="p-6">
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold">Customer Information</h3>
                <p className="text-sm text-muted-foreground">Search for existing customer or enter new details</p>
              </div>

              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search customer by name, email, or phone" className="pl-9" />
              </div>

              <Separator />

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>First Name</Label>
                  <Input placeholder="John" />
                </div>
                <div className="space-y-2">
                  <Label>Last Name</Label>
                  <Input placeholder="Smith" />
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input type="email" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <Input type="tel" placeholder="+1 (555) 000-0000" />
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold">Select Flight</h3>
                <p className="text-sm text-muted-foreground">Search and select a flight for the booking</p>
              </div>

              <div className="grid gap-4 md:grid-cols-4">
                <div className="space-y-2">
                  <Label>From</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Origin" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="JFK">JFK - New York</SelectItem>
                      <SelectItem value="LAX">LAX - Los Angeles</SelectItem>
                      <SelectItem value="ORD">ORD - Chicago</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>To</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Destination" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="JFK">JFK - New York</SelectItem>
                      <SelectItem value="LAX">LAX - Los Angeles</SelectItem>
                      <SelectItem value="ORD">ORD - Chicago</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input type="date" />
                </div>
                <div className="space-y-2">
                  <Label>Passengers</Label>
                  <Select value={String(passengerCount)} onValueChange={(v) => setPassengerCount(Number(v))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                        <SelectItem key={n} value={String(n)}>
                          {n} {n === 1 ? "passenger" : "passengers"}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button>
                <Search className="mr-2 h-4 w-4" />
                Search Flights
              </Button>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-medium">Available Flights</h4>
                <RadioGroup value={selectedFlight || ""} onValueChange={setSelectedFlight}>
                  {mockFlights.map((flight) => (
                    <div key={flight.id} className="relative">
                      <RadioGroupItem value={flight.id} id={flight.id} className="peer sr-only" />
                      <Label
                        htmlFor={flight.id}
                        className="flex cursor-pointer items-center justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5"
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                            <Plane className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium">{flight.number}</p>
                            <p className="text-sm text-muted-foreground">{flight.route}</p>
                          </div>
                        </div>
                        <div className="text-center">
                          <p className="font-medium">
                            {flight.departure} → {flight.arrival}
                          </p>
                          <p className="text-sm text-muted-foreground">{flight.duration}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-muted-foreground">{flight.seats} seats</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-bold">${flight.price}</p>
                          <p className="text-sm text-muted-foreground">per person</p>
                        </div>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold">Passenger Details</h3>
                <p className="text-sm text-muted-foreground">
                  Enter details for {passengerCount} {passengerCount === 1 ? "passenger" : "passengers"}
                </p>
              </div>

              {Array.from({ length: passengerCount }).map((_, index) => (
                <Card key={index}>
                  <CardHeader className="pb-4">
                    <CardTitle className="text-base">Passenger {index + 1}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label>First Name</Label>
                        <Input placeholder="First name" />
                      </div>
                      <div className="space-y-2">
                        <Label>Last Name</Label>
                        <Input placeholder="Last name" />
                      </div>
                      <div className="space-y-2">
                        <Label>Date of Birth</Label>
                        <Input type="date" />
                      </div>
                      <div className="space-y-2">
                        <Label>Passport Number</Label>
                        <Input placeholder="Passport number" />
                      </div>
                      <div className="space-y-2">
                        <Label>Nationality</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select country" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="US">United States</SelectItem>
                            <SelectItem value="UK">United Kingdom</SelectItem>
                            <SelectItem value="CA">Canada</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold">Payment</h3>
                <p className="text-sm text-muted-foreground">Complete the booking with payment details</p>
              </div>

              {/* Booking Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Booking Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Flight</span>
                    <span className="font-medium">SW101 - JFK → LAX</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date</span>
                    <span className="font-medium">Dec 5, 2025</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Passengers</span>
                    <span className="font-medium">{passengerCount}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Base fare ({passengerCount} x $299)</span>
                    <span className="font-medium">${299 * passengerCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Taxes & fees</span>
                    <span className="font-medium">${Math.round(299 * passengerCount * 0.12)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>${Math.round(299 * passengerCount * 1.12)}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Method */}
              <div className="space-y-4">
                <Label>Payment Method</Label>
                <RadioGroup defaultValue="card">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="card" id="card" />
                      <Label htmlFor="card">Credit/Debit Card</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="cash" id="cash" />
                      <Label htmlFor="cash">Cash</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="invoice" id="invoice" />
                      <Label htmlFor="invoice">Invoice</Label>
                    </div>
                  </div>
                </RadioGroup>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Card Number</Label>
                  <Input placeholder="1234 5678 9012 3456" />
                </div>
                <div className="space-y-2">
                  <Label>Cardholder Name</Label>
                  <Input placeholder="John Smith" />
                </div>
                <div className="space-y-2">
                  <Label>Expiry Date</Label>
                  <Input placeholder="MM/YY" />
                </div>
                <div className="space-y-2">
                  <Label>CVV</Label>
                  <Input placeholder="123" />
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="mt-8 flex justify-between">
            <Button variant="outline" onClick={prevStep} disabled={currentStep === 1}>
              Previous
            </Button>
            {currentStep < 4 ? (
              <Button onClick={nextStep}>Continue</Button>
            ) : (
              <Button onClick={() => router.push("/sales/reservations")}>Complete Booking</Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
