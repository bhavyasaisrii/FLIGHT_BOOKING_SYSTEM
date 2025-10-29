package com.skybook.repository;

import com.skybook.model.Passenger;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Passenger Repository for database operations
 */
@Repository
public interface PassengerRepository extends JpaRepository<Passenger, Long> {
}
