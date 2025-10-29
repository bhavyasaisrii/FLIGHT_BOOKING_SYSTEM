export interface FlightSearchParams {
  origin: string
  destination: string
  departureDate: string
  returnDate?: string
  passengers: number
  travelClass: "economy" | "premium_economy" | "business" | "first"
}

export interface Flight {
  id: string
  flight_number: string
  airline: string
  airline_code: string
  origin: string
  destination: string
  departure_time: string
  arrival_time: string
  duration_minutes: number
  price: number
  currency: string
  available_seats: number
  aircraft_type: string
  is_direct: boolean
  carbon_emissions: number
  cached_at: string
  search_date: string
}

const INDIAN_AIRPORTS = {
  DEL: "Delhi",
  BOM: "Mumbai",
  BLR: "Bangalore",
  MAA: "Chennai",
  CCU: "Kolkata",
  HYD: "Hyderabad",
  GOI: "Goa",
  AMD: "Ahmedabad",
  COK: "Kochi",
  PNQ: "Pune",
  JAI: "Jaipur",
  IXC: "Chandigarh",
}

const AIRLINES = [
  { name: "IndiGo", code: "6E" },
  { name: "Air India", code: "AI" },
  { name: "SpiceJet", code: "SG" },
  { name: "Vistara", code: "UK" },
  { name: "Go First", code: "G8" },
  { name: "AirAsia India", code: "I5" },
]

const generateMockFlights = (params: FlightSearchParams): Flight[] => {
  const flights: Flight[] = []
  const baseDate = new Date(params.departureDate)

  AIRLINES.forEach((airline, index) => {
    const departureHour = 6 + index * 3
    const durationMinutes = 120 + Math.floor(Math.random() * 180)

    const departureTime = new Date(baseDate)
    departureTime.setHours(departureHour, Math.floor(Math.random() * 60))

    const arrivalTime = new Date(departureTime)
    arrivalTime.setMinutes(arrivalTime.getMinutes() + durationMinutes)

    const basePrice =
      params.travelClass === "economy"
        ? 3500
        : params.travelClass === "premium_economy"
          ? 7000
          : params.travelClass === "business"
            ? 15000
            : 30000

    const priceVariation = basePrice * (0.8 + Math.random() * 0.4)

    flights.push({
      id: crypto.randomUUID(),
      flight_number: `${airline.code}-${Math.floor(1000 + Math.random() * 9000)}`,
      airline: airline.name,
      airline_code: airline.code,
      origin: params.origin,
      destination: params.destination,
      departure_time: departureTime.toISOString(),
      arrival_time: arrivalTime.toISOString(),
      duration_minutes: durationMinutes,
      price: Math.round(priceVariation * params.passengers),
      currency: "INR",
      available_seats: Math.floor(20 + Math.random() * 80),
      aircraft_type: ["A320", "B737", "A321", "B738"][Math.floor(Math.random() * 4)],
      is_direct: true,
      carbon_emissions: Math.round(durationMinutes * 0.15),
      cached_at: new Date().toISOString(),
      search_date: params.departureDate,
    })
  })

  return flights.sort((a, b) => a.price - b.price)
}

export const searchFlights = async (params: FlightSearchParams): Promise<Flight[]> => {
  return generateMockFlights(params)
}

export const getAlternativeDates = (departureDate: string): { date: string; savings: number }[] => {
  const alternatives = []
  const baseDate = new Date(departureDate)

  for (let i = -3; i <= 3; i++) {
    if (i === 0) continue
    const altDate = new Date(baseDate)
    altDate.setDate(altDate.getDate() + i)

    const savings = Math.floor(Math.random() * 2000) + 500
    alternatives.push({
      date: altDate.toISOString().split("T")[0],
      savings: i % 2 === 0 ? savings : -savings,
    })
  }

  return alternatives
}

export const getAlternativeRoutes = (origin: string, destination: string) => {
  const airports = Object.keys(INDIAN_AIRPORTS)
  const alternatives = []

  for (let i = 0; i < 2; i++) {
    const viaAirport = airports[Math.floor(Math.random() * airports.length)]
    if (viaAirport !== origin && viaAirport !== destination) {
      alternatives.push({
        via: viaAirport,
        city: INDIAN_AIRPORTS[viaAirport as keyof typeof INDIAN_AIRPORTS],
        savings: Math.floor(Math.random() * 1500) + 300,
        extraTime: Math.floor(Math.random() * 120) + 60,
      })
    }
  }

  return alternatives
}

export const getAirportName = (code: string): string => {
  return INDIAN_AIRPORTS[code as keyof typeof INDIAN_AIRPORTS] || code
}

export const getAirportCodes = () => Object.keys(INDIAN_AIRPORTS)
