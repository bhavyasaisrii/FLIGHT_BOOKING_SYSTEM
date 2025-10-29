package com.skybook.repository;

import com.skybook.model.Flight;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;

/**
 * Flight Repository for database operations
 */
@Repository
public interface FlightRepository extends JpaRepository<Flight, String> {
    
    List<Flight> findByOriginAndDestinationAndDepartureTimeBetween(
            String origin, 
            String destination, 
            LocalDateTime startTime, 
            LocalDateTime endTime
    );
    
    @Query("SELECT f FROM Flight f WHERE f.origin = :origin AND f.destination = :destination " +
           "AND DATE(f.departureTime) = DATE(:departureDate) AND f.travelClass = :travelClass")
    List<Flight> searchFlights(
            @Param("origin") String origin,
            @Param("destination") String destination,
            @Param("departureDate") LocalDateTime departureDate,
            @Param("travelClass") String travelClass
    );
}
