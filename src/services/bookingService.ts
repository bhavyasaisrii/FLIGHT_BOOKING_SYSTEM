import { storage, type StoredBooking } from "../lib/localStorage"

export interface PassengerDetails {
  firstName: string
  lastName: string
  age: number
  gender: "male" | "female" | "other"
  seatPreference?: "window" | "middle" | "aisle"
}

export interface BookingData {
  flightId: string
  passengers: PassengerDetails[]
  contactEmail: string
  contactPhone: string
  totalAmount: number
  seatNumbers?: string[]
}

export const createBooking = async (bookingData: BookingData, userId: string) => {
  if (!userId) {
    throw new Error("User must be authenticated to create booking")
  }

  const bookingReference = generateBookingReference()

  const booking: StoredBooking = {
    id: `booking_${Date.now()}`,
    userId,
    flightId: bookingData.flightId,
    passengers: bookingData.passengers,
    totalPrice: bookingData.totalAmount,
    status: "confirmed",
    createdAt: new Date().toISOString(),
  }

  storage.saveBooking(booking)
  return { ...booking, booking_reference: bookingReference }
}

export const getUserBookings = async (userId: string) => {
  if (!userId) {
    return []
  }

  return storage.getBookings(userId)
}

export const getBookingByReference = async (reference: string) => {
  const bookings = storage.getBookings()
  return bookings.find((b) => b.id === reference) || null
}

export const updateBookingStatus = async (
  bookingId: string,
  status: string,
  paymentStatus?: string,
  paymentId?: string,
) => {
  storage.updateBooking(bookingId, { status: status as any })
  return { id: bookingId, status }
}

export const generateBookingReference = (): string => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
  let result = "SB"
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

export const generateSeats = (numPassengers: number, preferences: string[]): string[] => {
  const rows = ["A", "B", "C", "D", "E", "F"]
  const seats: string[] = []
  let rowNum = Math.floor(Math.random() * 20) + 5

  preferences.forEach((pref) => {
    let seatLetter
    if (pref === "window") {
      seatLetter = Math.random() > 0.5 ? "A" : "F"
    } else if (pref === "aisle") {
      seatLetter = Math.random() > 0.5 ? "C" : "D"
    } else {
      seatLetter = Math.random() > 0.5 ? "B" : "E"
    }

    seats.push(`${rowNum}${seatLetter}`)
    if (seats.length < numPassengers) {
      const nextSeat = rows[rows.indexOf(seatLetter) + 1] || rows[0]
      seats.push(`${rowNum}${nextSeat}`)
      rowNum++
    }
  })

  return seats.slice(0, numPassengers)
}
