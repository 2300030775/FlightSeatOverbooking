package com.airline.overbooking.service;

import com.airline.overbooking.entity.Passenger;
import com.airline.overbooking.exception.ResourceNotFoundException;
import com.airline.overbooking.repository.PassengerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PassengerService {

    private final PassengerRepository passengerRepository;

    public Passenger addPassenger(Passenger passenger) {
        return passengerRepository.save(passenger);
    }

    public List<Passenger> getAllPassengers() {
        return passengerRepository.findAll();
    }

    public Passenger getPassengerById(Long id) {
        return passengerRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Passenger not found with ID: " + id));
    }
}