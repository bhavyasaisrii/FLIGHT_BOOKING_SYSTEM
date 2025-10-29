package com.skybook.controller;

import com.skybook.dto.BookingRequest;
import com.skybook.model.Booking;
import com.skybook.model.Flight;
import com.skybook.model.User;
import com.skybook.service.BookingService;
import com.skybook.service.FlightService;
import com.skybook.service.UserService;
import jakarta.servlet.http.HttpSession;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;
import java.util.List;

/**
 * Booking Controller - Handles booking operations
 */
@Controller
@RequestMapping("/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;
    private final UserService userService;
    private final FlightService flightService;

    @GetMapping("/new")
    public String newBookingPage(@RequestParam String flightId, Model model, HttpSession session) {
        // Store flight in session for later retrieval
        session.setAttribute("selectedFlightId", flightId);
        model.addAttribute("flightId", flightId);
        return "booking-form";
    }

    @PostMapping("/create")
    public String createBooking(@ModelAttribute BookingRequest bookingRequest,
                               Authentication authentication,
                               HttpSession session,
                               RedirectAttributes redirectAttributes) {
        try {
            String email = authentication.getName();
            User user = userService.findByEmail(email)
                    .orElseThrow(() -> new IllegalArgumentException("User not found"));

            // Get flight ID from session if not in request
            if (bookingRequest.getFlightId() == null || bookingRequest.getFlightId().isEmpty()) {
                bookingRequest.setFlightId((String) session.getAttribute("selectedFlightId"));
            }

            // Calculate total amount if not provided
            if (bookingRequest.getTotalAmount() == null) {
                @SuppressWarnings("unchecked")
                List<Flight> flights = (List<Flight>) session.getAttribute("searchedFlights");
                
                if (flights != null) {
                    Flight flight = flights.stream()
                            .filter(f -> f.getId().equals(bookingRequest.getFlightId()))
                            .findFirst()
                            .orElse(null);
                    
                    if (flight != null) {
                        bookingRequest.setTotalAmount(flight.getPrice());
                    }
                }
            }

            Booking booking = bookingService.createBooking(bookingRequest, user.getId());
            redirectAttributes.addFlashAttribute("message", "Booking created successfully!");
            redirectAttributes.addFlashAttribute("bookingReference", booking.getBookingReference());
            return "redirect:/payment?bookingId=" + booking.getId();
        } catch (Exception e) {
            redirectAttributes.addFlashAttribute("error", e.getMessage());
            return "redirect:/bookings/new?flightId=" + bookingRequest.getFlightId();
        }
    }

    @GetMapping("/{id}")
    public String bookingDetails(@PathVariable String id, Model model, Authentication authentication) {
        // Fetch and display booking details
        model.addAttribute("bookingId", id);
        return "booking-details";
    }

    @GetMapping("/my-bookings")
    public String myBookings(Model model, Authentication authentication) {
        String email = authentication.getName();
        User user = userService.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        List<Booking> bookings = bookingService.getUserBookings(user.getId());
        model.addAttribute("bookings", bookings);
        return "my-bookings";
    }

    @GetMapping("/reference/{reference}")
    public String findByReference(@PathVariable String reference, Model model) {
        Booking booking = bookingService.getBookingByReference(reference)
                .orElseThrow(() -> new IllegalArgumentException("Booking not found"));
        
        model.addAttribute("booking", booking);
        return "booking-details";
    }
}
