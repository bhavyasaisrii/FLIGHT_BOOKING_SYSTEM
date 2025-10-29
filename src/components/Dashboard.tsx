"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { Ticket, LogOut, Plane, Download } from "lucide-react"
import { getUserBookings } from "../services/bookingService"
import { useAuth } from "../contexts/AuthContext"
import { getAirportName } from "../services/flightService"
import { BookingStatusTracker } from "./BookingStatusTracker"

export const Dashboard: React.FC = () => {
  const { user, signOut } = useAuth()
  const [bookings, setBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedBooking, setSelectedBooking] = useState<any>(null)

  useEffect(() => {
    loadBookings()
  }, [user?.id])

  const loadBookings = async () => {
    try {
      if (user?.id) {
        const data = await getUserBookings(user.id)
        setBookings(data)
      }
    } catch (error) {
      console.error("Failed to load bookings:", error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const downloadETicket = (booking: any) => {
    const content = `
E-TICKET - ${booking.booking_reference}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PASSENGER DETAILS
${booking.passenger_details
  .map((p: any, i: number) => `${i + 1}. ${p.firstName} ${p.lastName} (${p.age} yrs, ${p.gender})`)
  .join("\n")}

FLIGHT DETAILS
Flight: ${booking.flights.flight_number}
Airline: ${booking.flights.airline}
From: ${booking.flights.origin} - ${getAirportName(booking.flights.origin)}
To: ${booking.flights.destination} - ${getAirportName(booking.flights.destination)}
Departure: ${new Date(booking.flights.departure_time).toLocaleString("en-IN")}
Arrival: ${new Date(booking.flights.arrival_time).toLocaleString("en-IN")}

SEATS: ${booking.seat_numbers?.join(", ") || "Not assigned"}

BOOKING INFORMATION
Reference: ${booking.booking_reference}
Status: ${booking.status.toUpperCase()}
Payment Status: ${booking.payment_status.toUpperCase()}
Total Amount: ₹${booking.total_amount.toLocaleString("en-IN")}

Contact: ${booking.contact_email} | ${booking.contact_phone}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Please arrive at the airport 2 hours before departure.
    `

    const blob = new Blob([content], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `eticket-${booking.booking_reference}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Plane className="w-12 h-12 text-blue-600 animate-bounce mx-auto mb-4" />
          <p className="text-gray-600">Loading your bookings...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">My Dashboard</h1>
              <p className="text-blue-100 mt-1">{user?.email}</p>
            </div>
            <button
              onClick={signOut}
              className="flex items-center gap-2 bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Ticket className="w-6 h-6 text-blue-600" />
            My Bookings
          </h2>

          {bookings.length === 0 ? (
            <div className="text-center py-12">
              <Plane className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 text-lg">No bookings yet</p>
              <p className="text-gray-400 mt-2">Start searching for flights to make your first booking</p>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-bold text-xl text-gray-900">{booking.booking_reference}</span>
                        <BookingStatusTracker
                          status={booking?.status || "pending"}
                          paymentStatus={booking?.payment_status || "pending"}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                        <div>
                          <p className="text-sm text-gray-500 mb-1">Flight Details</p>
                          <p className="font-semibold text-gray-900">
                            {booking.flights?.airline} {booking.flights?.flight_number}
                          </p>
                          <p className="text-sm text-gray-600">
                            {booking.flights?.origin} → {booking.flights?.destination}
                          </p>
                        </div>

                        <div>
                          <p className="text-sm text-gray-500 mb-1">Departure</p>
                          <p className="font-semibold text-gray-900">
                            {new Date(booking.flights?.departure_time).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </p>
                          <p className="text-sm text-gray-600">
                            {new Date(booking.flights?.departure_time).toLocaleTimeString("en-IN", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </p>
                        </div>

                        <div>
                          <p className="text-sm text-gray-500 mb-1">Passengers</p>
                          <p className="font-semibold text-gray-900">
                            {booking.passenger_details?.length || 0}{" "}
                            {booking.passenger_details?.length === 1 ? "Passenger" : "Passengers"}
                          </p>
                        </div>

                        <div>
                          <p className="text-sm text-gray-500 mb-1">Total Amount</p>
                          <p className="font-bold text-blue-600 text-lg">
                            ₹{booking.total_amount?.toLocaleString("en-IN") || "0"}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => setSelectedBooking(booking)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                      >
                        View Details
                      </button>
                      <button
                        onClick={() => downloadETicket(booking)}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center gap-2"
                      >
                        <Download className="w-4 h-4" />
                        E-Ticket
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {selectedBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">Booking Details</h2>
                  <p className="text-blue-100 mt-1">{selectedBooking.booking_reference}</p>
                </div>
                <button
                  onClick={() => setSelectedBooking(null)}
                  className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-full transition-colors"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h3 className="font-bold text-lg text-gray-900 mb-3">Flight Information</h3>
                <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                  <p>
                    <span className="font-semibold">Airline:</span> {selectedBooking.flights?.airline}
                  </p>
                  <p>
                    <span className="font-semibold">Flight:</span> {selectedBooking.flights?.flight_number}
                  </p>
                  <p>
                    <span className="font-semibold">Route:</span> {getAirportName(selectedBooking.flights?.origin)} →{" "}
                    {getAirportName(selectedBooking.flights?.destination)}
                  </p>
                  <p>
                    <span className="font-semibold">Departure:</span>{" "}
                    {new Date(selectedBooking.flights?.departure_time).toLocaleString("en-IN")}
                  </p>
                  <p>
                    <span className="font-semibold">Arrival:</span>{" "}
                    {new Date(selectedBooking.flights?.arrival_time).toLocaleString("en-IN")}
                  </p>
                  {selectedBooking.seat_numbers && (
                    <p>
                      <span className="font-semibold">Seats:</span> {selectedBooking.seat_numbers.join(", ")}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <h3 className="font-bold text-lg text-gray-900 mb-3">Passenger Details</h3>
                <div className="space-y-2">
                  {selectedBooking.passenger_details?.map((passenger: any, index: number) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-4">
                      <p className="font-semibold">
                        {passenger.firstName} {passenger.lastName}
                      </p>
                      <p className="text-sm text-gray-600">
                        {passenger.age} years, {passenger.gender}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-bold text-lg text-gray-900 mb-3">Contact Information</h3>
                <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                  <p>
                    <span className="font-semibold">Email:</span> {selectedBooking.contact_email}
                  </p>
                  <p>
                    <span className="font-semibold">Phone:</span> {selectedBooking.contact_phone}
                  </p>
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">Total Amount:</span>
                  <span className="text-2xl font-bold text-blue-600">
                    ₹{selectedBooking.total_amount?.toLocaleString("en-IN") || "0"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
