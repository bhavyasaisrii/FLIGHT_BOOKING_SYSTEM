package com.skybook.controller;

import com.skybook.model.Booking;
import com.skybook.service.BookingService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

/**
 * Payment Controller - Handles payment processing
 */
@Controller
@RequestMapping("/payment")
@RequiredArgsConstructor
public class PaymentController {

    private final BookingService bookingService;

    @GetMapping
    public String paymentPage(@RequestParam String bookingId, Model model) {
        Booking booking = bookingService.getBookingById(bookingId)
                .orElseThrow(() -> new IllegalArgumentException("Booking not found"));
        
        model.addAttribute("bookingId", bookingId);
        model.addAttribute("booking", booking);
        model.addAttribute("flight", booking.getFlight());
        model.addAttribute("totalAmount", booking.getTotalAmount());
        
        return "payment";
    }

    @PostMapping("/process")
    public String processPayment(@RequestParam String bookingId,
                                @RequestParam String paymentMethod,
                                @RequestParam(required = false) String cardNumber,
                                @RequestParam(required = false) String upiId,
                                RedirectAttributes redirectAttributes) {
        try {
            // Simulate payment processing
            String paymentId = "PAY" + System.currentTimeMillis();
            
            bookingService.updateBookingStatus(
                    bookingId,
                    Booking.BookingStatus.CONFIRMED,
                    Booking.PaymentStatus.COMPLETED,
                    paymentId
            );

            redirectAttributes.addFlashAttribute("message", "Payment successful!");
            return "redirect:/payment/success?bookingId=" + bookingId;
        } catch (Exception e) {
            redirectAttributes.addFlashAttribute("error", "Payment failed: " + e.getMessage());
            return "redirect:/payment?bookingId=" + bookingId;
        }
    }

    @GetMapping("/success")
    public String paymentSuccess(@RequestParam String bookingId, Model model) {
        Booking booking = bookingService.getBookingById(bookingId)
                .orElseThrow(() -> new IllegalArgumentException("Booking not found"));
        
        model.addAttribute("bookingId", bookingId);
        model.addAttribute("booking", booking);
        model.addAttribute("bookingReference", booking.getBookingReference());
        model.addAttribute("flight", booking.getFlight());
        
        return "payment-success";
    }
}
