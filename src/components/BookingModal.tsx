"use client"

import type React from "react"
import { useState } from "react"
import { X, Phone, Mail, CreditCard } from "lucide-react"
import type { Flight } from "../services/flightService"
import type { PassengerDetails } from "../services/bookingService"
import { createBooking, generateSeats } from "../services/bookingService"
import { getAirportName } from "../services/flightService"
import { PaymentModal } from "./PaymentModal"
import { useAuth } from "../contexts/AuthContext"

interface BookingModalProps {
  flight: Flight
  onClose: () => void
  onSuccess: (bookingReference: string) => void
}

export const BookingModal: React.FC<BookingModalProps> = ({ flight, onClose, onSuccess }) => {
  const { user } = useAuth()
  const [step, setStep] = useState(1)
  const [passengers, setPassengers] = useState<PassengerDetails[]>([
    { firstName: "", lastName: "", age: 0, gender: "male", seatPreference: "window" },
  ])
  const [contactEmail, setContactEmail] = useState("")
  const [contactPhone, setContactPhone] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [showPayment, setShowPayment] = useState(false)
  const [bookingId, setBookingId] = useState<string | null>(null)

  const addPassenger = () => {
    setPassengers([...passengers, { firstName: "", lastName: "", age: 0, gender: "male", seatPreference: "aisle" }])
  }

  const updatePassenger = (index: number, field: keyof PassengerDetails, value: any) => {
    const updated = [...passengers]
    updated[index] = { ...updated[index], [field]: value }
    setPassengers(updated)
  }

  const removePassenger = (index: number) => {
    if (passengers.length > 1) {
      setPassengers(passengers.filter((_, i) => i !== index))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const seatPreferences = passengers.map((p) => p.seatPreference || "aisle")
      const seatNumbers = generateSeats(passengers.length, seatPreferences)

      const booking = await createBooking(
        {
          flightId: flight.id,
          passengers,
          contactEmail,
          contactPhone,
          totalAmount: flight.price,
          seatNumbers,
        },
        user?.id || "",
      )

      setBookingId(booking.id)
      setShowPayment(true)
    } catch (err: any) {
      setError(err.message || "Failed to create booking")
    } finally {
      setLoading(false)
    }
  }

  const handlePaymentSuccess = () => {
    if (bookingId) {
      onSuccess(bookingId)
    }
  }

  const departureTime = new Date(flight.departure_time)
  const arrivalTime = new Date(flight.arrival_time)

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 flex justify-between items-center rounded-t-2xl">
          <div>
            <h2 className="text-2xl font-bold">Complete Your Booking</h2>
            <p className="text-blue-100 mt-1">
              {flight.origin} → {flight.destination} • {flight.airline}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="bg-blue-50 rounded-xl p-4 mb-6">
            <div className="flex justify-between items-center text-sm">
              <div>
                <p className="font-semibold text-gray-900">
                  {departureTime.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
                </p>
                <p className="text-gray-600">{getAirportName(flight.origin)}</p>
              </div>
              <div className="text-center">
                <p className="text-gray-600">Duration</p>
                <p className="font-semibold">
                  {Math.floor(flight.duration_minutes / 60)}h {flight.duration_minutes % 60}m
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900">
                  {arrivalTime.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
                </p>
                <p className="text-gray-600">{getAirportName(flight.destination)}</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-900">Passenger Details</h3>
                <button
                  type="button"
                  onClick={addPassenger}
                  className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                >
                  + Add Passenger
                </button>
              </div>

              {passengers.map((passenger, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-4 mb-4">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-semibold text-gray-900">Passenger {index + 1}</h4>
                    {passengers.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removePassenger(index)}
                        className="text-red-600 hover:text-red-700 text-sm"
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                      <input
                        type="text"
                        value={passenger.firstName}
                        onChange={(e) => updatePassenger(index, "firstName", e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                      <input
                        type="text"
                        value={passenger.lastName}
                        onChange={(e) => updatePassenger(index, "lastName", e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                      <input
                        type="number"
                        value={passenger.age || ""}
                        onChange={(e) => updatePassenger(index, "age", Number(e.target.value))}
                        min="1"
                        max="120"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                      <select
                        value={passenger.gender}
                        onChange={(e) => updatePassenger(index, "gender", e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Seat Preference</label>
                      <select
                        value={passenger.seatPreference}
                        onChange={(e) => updatePassenger(index, "seatPreference", e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="window">Window</option>
                        <option value="middle">Middle</option>
                        <option value="aisle">Aisle</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-900">Contact Information</h3>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <Mail className="inline w-4 h-4 mr-1" />
                  Email Address
                </label>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <Phone className="inline w-4 h-4 mr-1" />
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            {error && <div className="bg-red-50 text-red-700 p-4 rounded-lg">{error}</div>}

            <div className="border-t pt-4">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold text-gray-900">Total Amount:</span>
                <span className="text-3xl font-bold text-blue-600">₹{flight.price.toLocaleString("en-IN")}</span>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-lg font-bold text-lg hover:from-blue-700 hover:to-blue-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
              >
                <CreditCard className="w-5 h-5" />
                {loading ? "Processing..." : "Proceed to Payment"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {showPayment && bookingId && (
        <PaymentModal
          bookingId={bookingId}
          amount={flight.price}
          onSuccess={handlePaymentSuccess}
          onCancel={() => setShowPayment(false)}
        />
      )}
    </div>
  )
}
