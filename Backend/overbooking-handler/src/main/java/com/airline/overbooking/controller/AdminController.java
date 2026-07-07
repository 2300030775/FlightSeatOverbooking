package com.airline.overbooking.controller;

import com.airline.overbooking.dto.DashboardStatsDTO;
import com.airline.overbooking.dto.LoginRequestDTO;
import com.airline.overbooking.repository.BookingRepository;
import com.airline.overbooking.repository.FlightRepository;
import com.airline.overbooking.repository.PassengerRepository;
import com.airline.overbooking.repository.WaitlistRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin("*")
@RequiredArgsConstructor
public class AdminController {

    private final FlightRepository flightRepository;
    private final PassengerRepository passengerRepository;
    private final BookingRepository bookingRepository;
    private final WaitlistRepository waitlistRepository;

    @PostMapping("/login")
    public ResponseEntity<String> login(@Valid @RequestBody LoginRequestDTO loginRequest) {
        // Simple hardcoded check for the project scope
        if ("admin".equals(loginRequest.getUsername()) && "admin123".equals(loginRequest.getPassword())) {
            return ResponseEntity.ok("Login successful");
        }
        return ResponseEntity.status(401).body("Invalid credentials");
    }

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardStatsDTO> getDashboardStats() {
        long totalFlights = flightRepository.count();
        long totalPassengers = passengerRepository.count();
        long totalBookings = bookingRepository.count();
        long totalWaitlisted = waitlistRepository.count();
        
        return ResponseEntity.ok(new DashboardStatsDTO(totalFlights, totalPassengers, totalBookings, totalWaitlisted));
    }
}