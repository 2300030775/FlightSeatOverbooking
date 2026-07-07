package com.airline.overbooking.service;

import com.airline.overbooking.entity.Flight;
import com.airline.overbooking.exception.ResourceNotFoundException;
import com.airline.overbooking.repository.FlightRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FlightService {

    private final FlightRepository flightRepository;

    public Flight addFlight(Flight flight) {
        // When a new flight is created, available seats should match total seats
        flight.setAvailableSeats(flight.getTotalSeats());
        flight.setFlightStatus("SCHEDULED");
        return flightRepository.save(flight);
    }

    public List<Flight> getAllFlights() {
        return flightRepository.findAll();
    }

    public Flight getFlightById(Long id) {
        return flightRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Flight not found with ID: " + id));
    }

    public void deleteFlight(Long id) {
        Flight flight = getFlightById(id);
        flightRepository.delete(flight);
    }
}