package com.skybook.service;

import com.skybook.dto.BookingRequest;
import com.skybook.dto.PassengerDTO;
import com.skybook.model.Booking;
import com.skybook.model.Flight;
import com.skybook.model.Passenger;
import com.skybook.model.User;
import com.skybook.repository.BookingRepository;
import com.skybook.repository.FlightRepository;
import com.skybook.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;

/**
 * Booking Service - Converted from TypeScript bookingService.ts
 */
@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final FlightRepository flightRepository;
    private final UserRepository userRepository;

    /**
     * Create a new booking
     */
    @Transactional
    public Booking createBooking(BookingRequest bookingRequest, String userId) {
        if (userId == null || userId.isEmpty()) {
            throw new IllegalArgumentException("User must be authenticated to create booking");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        Flight flight = flightRepository.findById(bookingRequest.getFlightId())
                .orElseThrow(() -> new IllegalArgumentException("Flight not found"));

        String bookingReference = generateBookingReference();

        Booking booking = new Booking();
        booking.setBookingReference(bookingReference);
        booking.setUser(user);
        booking.setFlight(flight);
        booking.setContactEmail(bookingRequest.getContactEmail());
        booking.setContactPhone(bookingRequest.getContactPhone());
        booking.setTotalAmount(bookingRequest.getTotalAmount());
        booking.setStatus(Booking.BookingStatus.CONFIRMED);
        booking.setPaymentStatus(Booking.PaymentStatus.PENDING);

        // Generate seat numbers if not provided
        List<String> seatNumbers = bookingRequest.getSeatNumbers();
        if (seatNumbers == null || seatNumbers.isEmpty()) {
            List<String> preferences = bookingRequest.getPassengers().stream()
                    .map(p -> p.getSeatPreference() != null ? p.getSeatPreference().name().toLowerCase() : "aisle")
                    .toList();
            seatNumbers = generateSeats(bookingRequest.getPassengers().size(), preferences);
        }
        booking.setSeatNumbers(seatNumbers);

        // Convert passenger DTOs to entities
        List<Passenger> passengers = new ArrayList<>();
        for (int i = 0; i < bookingRequest.getPassengers().size(); i++) {
            PassengerDTO dto = bookingRequest.getPassengers().get(i);
            Passenger passenger = new Passenger();
            passenger.setBooking(booking);
            passenger.setFirstName(dto.getFirstName());
            passenger.setLastName(dto.getLastName());
            
            // Calculate age from date of birth if provided
            if (dto.getDateOfBirth() != null) {
                int age = java.time.Period.between(dto.getDateOfBirth(), java.time.LocalDate.now()).getYears();
                passenger.setAge(age);
            } else if (dto.getAge() != null) {
                passenger.setAge(dto.getAge());
            }
            
            passenger.setGender(dto.getGender());
            passenger.setPassportNumber(dto.getPassportNumber());
            passenger.setSeatPreference(dto.getSeatPreference());
            
            // Assign seat number
            if (i < seatNumbers.size()) {
                passenger.setSeatNumber(seatNumbers.get(i));
            }
            
            passengers.add(passenger);
        }
        booking.setPassengers(passengers);

        return bookingRepository.save(booking);
    }

    /**
     * Get all bookings for a user
     */
    public List<Booking> getUserBookings(String userId) {
        if (userId == null || userId.isEmpty()) {
            return Collections.emptyList();
        }
        return bookingRepository.findByUserId(userId);
    }

    /**
     * Get booking by reference number
     */
    public Optional<Booking> getBookingByReference(String reference) {
        return bookingRepository.findByBookingReference(reference);
    }

    /**
     * Get booking by ID
     */
    public Optional<Booking> getBookingById(String bookingId) {
        return bookingRepository.findById(bookingId);
    }

    /**
     * Update booking status
     */
    @Transactional
    public Booking updateBookingStatus(String bookingId, Booking.BookingStatus status, 
                                       Booking.PaymentStatus paymentStatus, String paymentId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new IllegalArgumentException("Booking not found"));

        if (status != null) {
            booking.setStatus(status);
        }
        if (paymentStatus != null) {
            booking.setPaymentStatus(paymentStatus);
        }
        if (paymentId != null) {
            booking.setPaymentId(paymentId);
        }

        return bookingRepository.save(booking);
    }

    /**
     * Generate booking reference number
     */
    public String generateBookingReference() {
        String chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        StringBuilder result = new StringBuilder("SB");
        Random random = new Random();

        for (int i = 0; i < 8; i++) {
            result.append(chars.charAt(random.nextInt(chars.length())));
        }

        return result.toString();
    }

    /**
     * Generate seat assignments
     */
    public List<String> generateSeats(int numPassengers, List<String> preferences) {
        String[] rows = {"A", "B", "C", "D", "E", "F"};
        List<String> seats = new ArrayList<>();
        Random random = new Random();
        int rowNum = 5 + random.nextInt(20);

        for (String pref : preferences) {
            String seatLetter;
            switch (pref.toLowerCase()) {
                case "window" -> seatLetter = random.nextBoolean() ? "A" : "F";
                case "aisle" -> seatLetter = random.nextBoolean() ? "C" : "D";
                default -> seatLetter = random.nextBoolean() ? "B" : "E";
            }

            seats.add(rowNum + seatLetter);
            
            if (seats.size() < numPassengers) {
                int currentIndex = Arrays.asList(rows).indexOf(seatLetter);
                String nextSeat = rows[(currentIndex + 1) % rows.length];
                seats.add(rowNum + nextSeat);
                rowNum++;
            }

            if (seats.size() >= numPassengers) {
                break;
            }
        }

        return seats.subList(0, Math.min(seats.size(), numPassengers));
    }
}
