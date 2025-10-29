package com.skybook.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

/**
 * Booking Request DTO - Converted from TypeScript BookingData interface
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class BookingRequest {
    private String flightId;
    private List<PassengerDTO> passengers;
    private String contactEmail;
    private String contactPhone;
    private String specialRequests;
    private Double totalAmount;
    private List<String> seatNumbers;
}
