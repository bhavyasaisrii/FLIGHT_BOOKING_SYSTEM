package com.skybook.dto;

import com.skybook.model.Passenger;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

/**
 * Passenger DTO - Converted from TypeScript PassengerDetails interface
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class PassengerDTO {
    private String firstName;
    private String lastName;
    private LocalDate dateOfBirth;
    private Integer age;
    private Passenger.Gender gender;
    private String passportNumber;
    private Passenger.SeatPreference seatPreference;
    private String mealPreference;
}
