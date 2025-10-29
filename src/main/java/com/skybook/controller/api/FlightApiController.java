package com.skybook.controller.api;

import com.skybook.dto.FlightSearchParams;
import com.skybook.model.Flight;
import com.skybook.service.FlightService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

/**
 * REST API Controller for Flight operations
 */
@RestController
@RequestMapping("/api/flights")
@RequiredArgsConstructor
public class FlightApiController {

    private final FlightService flightService;

    @PostMapping("/search")
    public ResponseEntity<List<Flight>> searchFlights(@RequestBody FlightSearchParams params) {
        List<Flight> flights = flightService.searchFlights(params);
        return ResponseEntity.ok(flights);
    }

    @GetMapping("/alternative-dates")
    public ResponseEntity<List<Map<String, Object>>> getAlternativeDates(@RequestParam String departureDate) {
        return ResponseEntity.ok(flightService.getAlternativeDates(departureDate));
    }

    @GetMapping("/alternative-routes")
    public ResponseEntity<List<Map<String, Object>>> getAlternativeRoutes(
            @RequestParam String origin,
            @RequestParam String destination) {
        return ResponseEntity.ok(flightService.getAlternativeRoutes(origin, destination));
    }

    @GetMapping("/airports")
    public ResponseEntity<Map<String, String>> getAirports() {
        return ResponseEntity.ok(flightService.getAirports());
    }
}
