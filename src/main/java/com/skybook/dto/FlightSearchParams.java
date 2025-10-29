package com.skybook.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

/**
 * Flight Search Parameters DTO - Converted from TypeScript FlightSearchParams interface
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class FlightSearchParams {
    private String origin;
    private String destination;
    private LocalDate departureDate;
    private LocalDate returnDate;
    private Integer passengers = 1;
    private TravelClass travelClass = TravelClass.ECONOMY;

    public enum TravelClass {
        ECONOMY("economy"),
        PREMIUM_ECONOMY("premium_economy"),
        BUSINESS("business"),
        FIRST("first");

        private final String value;

        TravelClass(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }

        public static TravelClass fromString(String text) {
            for (TravelClass tc : TravelClass.values()) {
                if (tc.value.equalsIgnoreCase(text)) {
                    return tc;
                }
            }
            return ECONOMY;
        }
    }
}
