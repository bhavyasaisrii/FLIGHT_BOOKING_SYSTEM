export interface StoredUser {
  id: string
  email: string
  password: string
  fullName: string
}

export interface StoredBooking {
  id: string
  userId: string
  flightId: string
  passengers: number
  totalPrice: number
  status: string
  createdAt: string
}

const USERS_KEY = "skybook_users"
const BOOKINGS_KEY = "skybook_bookings"
const CURRENT_USER_KEY = "skybook_current_user"

export const storage = {
  // User management
  getUsers: (): StoredUser[] => {
    try {
      const data = localStorage.getItem(USERS_KEY)
      return data ? JSON.parse(data) : []
    } catch {
      return []
    }
  },

  saveUser: (user: StoredUser) => {
    const users = storage.getUsers()
    const existing = users.findIndex((u) => u.email === user.email)
    if (existing >= 0) {
      users[existing] = user
    } else {
      users.push(user)
    }
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
  },

  findUser: (email: string) => {
    return storage.getUsers().find((u) => u.email === email)
  },

  getCurrentUser: (): StoredUser | null => {
    try {
      const data = localStorage.getItem(CURRENT_USER_KEY)
      return data ? JSON.parse(data) : null
    } catch {
      return null
    }
  },

  setCurrentUser: (user: StoredUser | null) => {
    if (user) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))
    } else {
      localStorage.removeItem(CURRENT_USER_KEY)
    }
  },

  // Booking management
  getBookings: (userId?: string): StoredBooking[] => {
    try {
      const data = localStorage.getItem(BOOKINGS_KEY)
      const bookings = data ? JSON.parse(data) : []
      return userId ? bookings.filter((b: StoredBooking) => b.userId === userId) : bookings
    } catch {
      return []
    }
  },

  saveBooking: (booking: StoredBooking) => {
    const bookings = storage.getBookings()
    bookings.push(booking)
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings))
  },

  updateBooking: (bookingId: string, updates: Partial<StoredBooking>) => {
    const bookings = storage.getBookings()
    const index = bookings.findIndex((b) => b.id === bookingId)
    if (index >= 0) {
      bookings[index] = { ...bookings[index], ...updates }
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings))
    }
  },
}
