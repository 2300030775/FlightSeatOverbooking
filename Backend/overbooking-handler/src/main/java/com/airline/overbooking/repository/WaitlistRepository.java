package com.airline.overbooking.repository;

import com.airline.overbooking.entity.Waitlist;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface WaitlistRepository extends JpaRepository<Waitlist, Long> {
    // This automatically creates our priority queue by sorting by request date
    List<Waitlist> findByFlightIdOrderByRequestDateAsc(Long flightId);
}