package com.skybook.repository;

import com.skybook.model.Booking;
import com.skybook.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

/**
 * Booking Repository for database operations
 */
@Repository
public interface BookingRepository extends JpaRepository<Booking, String> {
    
    List<Booking> findByUser(User user);
    
    List<Booking> findByUserId(String userId);
    
    Optional<Booking> findByBookingReference(String bookingReference);
    
    List<Booking> findByUserOrderByCreatedAtDesc(User user);
}
