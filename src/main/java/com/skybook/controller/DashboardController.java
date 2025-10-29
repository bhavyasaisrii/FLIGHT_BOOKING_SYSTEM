package com.skybook.controller;

import com.skybook.model.Booking;
import com.skybook.model.User;
import com.skybook.service.BookingService;
import com.skybook.service.FlightService;
import com.skybook.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import java.util.List;

/**
 * Dashboard Controller - User dashboard
 */
@Controller
@RequiredArgsConstructor
public class DashboardController {

    private final UserService userService;
    private final BookingService bookingService;
    private final FlightService flightService;

    @GetMapping("/dashboard")
    public String dashboard(Model model, Authentication authentication) {
        String email = authentication.getName();
        User user = userService.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        List<Booking> bookings = bookingService.getUserBookings(user.getId());
        
        model.addAttribute("user", user);
        model.addAttribute("bookings", bookings);
        
        return "dashboard";
    }

    @GetMapping("/search")
    public String searchPage(Model model) {
        model.addAttribute("airports", flightService.getAirports());
        return "search";
    }

    @GetMapping("/ai-chat")
    public String aiChatPage() {
        return "ai-chat";
    }

    @GetMapping("/pokuri-profile")
    public String pokuriProfilePage() {
        return "pokuri-profile";
    }
}
