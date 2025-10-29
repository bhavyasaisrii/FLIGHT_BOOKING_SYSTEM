package com.skybook.service;

import com.skybook.dto.FlightSearchParams;
import com.skybook.model.Flight;
import com.skybook.repository.FlightRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.*;

/**
 * Flight Service - Converted from TypeScript flightService.ts
 */
@Service
@RequiredArgsConstructor
public class FlightService {

    private final FlightRepository flightRepository;

    private static final Map<String, String> INDIAN_AIRPORTS = Map.ofEntries(
            Map.entry("DEL", "Delhi"),
            Map.entry("BOM", "Mumbai"),
            Map.entry("BLR", "Bangalore"),
            Map.entry("MAA", "Chennai"),
            Map.entry("CCU", "Kolkata"),
            Map.entry("HYD", "Hyderabad"),
            Map.entry("GOI", "Goa"),
            Map.entry("AMD", "Ahmedabad"),
            Map.entry("COK", "Kochi"),
            Map.entry("PNQ", "Pune"),
            Map.entry("JAI", "Jaipur"),
            Map.entry("IXC", "Chandigarh")
    );

    private static final List<Map<String, String>> AIRLINES = List.of(
            Map.of("name", "IndiGo", "code", "6E"),
            Map.of("name", "Air India", "code", "AI"),
            Map.of("name", "SpiceJet", "code", "SG"),
            Map.of("name", "Vistara", "code", "UK"),
            Map.of("name", "Go First", "code", "G8"),
            Map.of("name", "AirAsia India", "code", "I5")
    );

    /**
     * Search flights based on parameters
     */
    public List<Flight> searchFlights(FlightSearchParams params) {
        // Generate mock flights (similar to TypeScript implementation)
        return generateMockFlights(params);
    }

    /**
     * Generate mock flight data
     */
    private List<Flight> generateMockFlights(FlightSearchParams params) {
        List<Flight> flights = new ArrayList<>();
        Random random = new Random();

        for (int i = 0; i < AIRLINES.size(); i++) {
            Map<String, String> airline = AIRLINES.get(i);
            int departureHour = 6 + i * 3;
            int durationMinutes = 120 + random.nextInt(180);

            LocalDateTime departureTime = params.getDepartureDate().atTime(departureHour, random.nextInt(60));
            LocalDateTime arrivalTime = departureTime.plusMinutes(durationMinutes);

            double basePrice = switch (params.getTravelClass()) {
                case PREMIUM_ECONOMY -> 7000;
                case BUSINESS -> 15000;
                case FIRST -> 30000;
                default -> 3500;
            };

            double priceVariation = basePrice * (0.8 + random.nextDouble() * 0.4);
            double totalPrice = Math.round(priceVariation * params.getPassengers());

            Flight flight = new Flight();
            flight.setId(UUID.randomUUID().toString());
            flight.setFlightNumber(airline.get("code") + "-" + (1000 + random.nextInt(9000)));
            flight.setAirline(airline.get("name"));
            flight.setAirlineCode(airline.get("code"));
            flight.setOrigin(params.getOrigin());
            flight.setDestination(params.getDestination());
            flight.setDepartureTime(departureTime);
            flight.setArrivalTime(arrivalTime);
            flight.setDurationMinutes(durationMinutes);
            flight.setPrice(totalPrice);
            flight.setCurrency("INR");
            flight.setAvailableSeats(20 + random.nextInt(80));
            flight.setAircraftType(new String[]{"A320", "B737", "A321", "B738"}[random.nextInt(4)]);
            flight.setIsDirect(true);
            flight.setCarbonEmissions((int) Math.round(durationMinutes * 0.15));
            flight.setCachedAt(LocalDateTime.now());
            flight.setSearchDate(params.getDepartureDate().toString());
            flight.setTravelClass(params.getTravelClass().getValue());

            flights.add(flight);
        }

        // Sort by price
        flights.sort(Comparator.comparing(Flight::getPrice));
        return flights;
    }

    /**
     * Get alternative dates with price variations
     */
    public List<Map<String, Object>> getAlternativeDates(String departureDate) {
        List<Map<String, Object>> alternatives = new ArrayList<>();
        Random random = new Random();

        for (int i = -3; i <= 3; i++) {
            if (i == 0) continue;

            LocalDateTime altDate = LocalDateTime.parse(departureDate + "T00:00:00").plusDays(i);
            int savings = 500 + random.nextInt(2000);

            Map<String, Object> alternative = new HashMap<>();
            alternative.put("date", altDate.toLocalDate().toString());
            alternative.put("savings", i % 2 == 0 ? savings : -savings);
            alternatives.add(alternative);
        }

        return alternatives;
    }

    /**
     * Get alternative routes via different airports
     */
    public List<Map<String, Object>> getAlternativeRoutes(String origin, String destination) {
        List<Map<String, Object>> alternatives = new ArrayList<>();
        Random random = new Random();
        List<String> airports = new ArrayList<>(INDIAN_AIRPORTS.keySet());

        for (int i = 0; i < 2; i++) {
            String viaAirport = airports.get(random.nextInt(airports.size()));
            if (!viaAirport.equals(origin) && !viaAirport.equals(destination)) {
                Map<String, Object> route = new HashMap<>();
                route.put("via", viaAirport);
                route.put("city", INDIAN_AIRPORTS.get(viaAirport));
                route.put("savings", 300 + random.nextInt(1500));
                route.put("extraTime", 60 + random.nextInt(120));
                alternatives.add(route);
            }
        }

        return alternatives;
    }

    /**
     * Get airport name from code
     */
    public String getAirportName(String code) {
        return INDIAN_AIRPORTS.getOrDefault(code, code);
    }

    /**
     * Get all airport codes
     */
    public Set<String> getAirportCodes() {
        return INDIAN_AIRPORTS.keySet();
    }

    /**
     * Get all airports map
     */
    public Map<String, String> getAirports() {
        return INDIAN_AIRPORTS;
    }
}
