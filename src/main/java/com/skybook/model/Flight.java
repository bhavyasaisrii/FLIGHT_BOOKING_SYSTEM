package com.skybook.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

/**
 * Flight entity - Converted from TypeScript Flight interface
 */
@Entity
@Table(name = "flights")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Flight {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(name = "flight_number", nullable = false)
    private String flightNumber;

    @Column(nullable = false)
    private String airline;

    @Column(name = "airline_code", nullable = false)
    private String airlineCode;

    @Column(nullable = false)
    private String origin;

    @Column(nullable = false)
    private String destination;

    @Column(name = "departure_time", nullable = false)
    private LocalDateTime departureTime;

    @Column(name = "arrival_time", nullable = false)
    private LocalDateTime arrivalTime;

    @Column(name = "duration_minutes", nullable = false)
    private Integer durationMinutes;

    @Column(nullable = false)
    private Double price;

    @Column(nullable = false)
    private String currency = "INR";

    @Column(name = "available_seats", nullable = false)
    private Integer availableSeats;

    @Column(name = "aircraft_type")
    private String aircraftType;

    @Column(name = "is_direct")
    private Boolean isDirect = true;

    @Column(name = "carbon_emissions")
    private Integer carbonEmissions;

    @Column(name = "cached_at")
    private LocalDateTime cachedAt;

    @Column(name = "search_date")
    private String searchDate;

    @Column(name = "travel_class")
    private String travelClass;

    @PrePersist
    protected void onCreate() {
        if (cachedAt == null) {
            cachedAt = LocalDateTime.now();
        }
    }
}
