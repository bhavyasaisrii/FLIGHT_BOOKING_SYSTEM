package com.skybook.controller;

import com.skybook.dto.FlightSearchParams;
import com.skybook.model.Flight;
import com.skybook.service.FlightService;
import jakarta.servlet.http.HttpSession;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

/**
 * Flight Controller - Handles flight search and related operations
 */
@Controller
@RequestMapping("/flights")
@RequiredArgsConstructor
public class FlightController {

    private final FlightService flightService;

    @GetMapping("/search")
    public String searchPage(Model model) {
        model.addAttribute("airports", flightService.getAirports());
        return "flight-search";
    }

    @PostMapping("/search")
    public String searchFlights(@ModelAttribute FlightSearchParams params, Model model, HttpSession session) {
        List<Flight> flights = flightService.searchFlights(params);
        
        // Store flights in session for booking process
        session.setAttribute("searchedFlights", flights);
        
        model.addAttribute("flights", flights);
        model.addAttribute("searchParams", params);
        model.addAttribute("airports", flightService.getAirports());
        
        // Get alternative dates and routes
        if (params.getDepartureDate() != null) {
            List<Map<String, Object>> altDates = flightService.getAlternativeDates(params.getDepartureDate().toString());
            model.addAttribute("alternativeDates", altDates);
        }
        
        if (params.getOrigin() != null && params.getDestination() != null) {
            List<Map<String, Object>> altRoutes = flightService.getAlternativeRoutes(params.getOrigin(), params.getDestination());
            model.addAttribute("alternativeRoutes", altRoutes);
        }
        
        return "flight-results";
    }

    @GetMapping("/{id}")
    public String flightDetails(@PathVariable String id, Model model) {
        // This would fetch flight details by ID
        model.addAttribute("flightId", id);
        return "flight-details";
    }
}
