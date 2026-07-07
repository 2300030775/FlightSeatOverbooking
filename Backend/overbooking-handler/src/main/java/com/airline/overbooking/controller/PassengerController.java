package com.airline.overbooking.controller;

import com.airline.overbooking.dto.PassengerDTO;
import com.airline.overbooking.entity.Passenger;
import com.airline.overbooking.service.PassengerService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/passengers")
@CrossOrigin("*")
@RequiredArgsConstructor
public class PassengerController {

    private final PassengerService passengerService;

    @PostMapping
    public ResponseEntity<Passenger> addPassenger(@Valid @RequestBody PassengerDTO passengerDTO) {
        Passenger passenger = new Passenger();
        passenger.setName(passengerDTO.getName());
        passenger.setPassportNumber(passengerDTO.getPassportNumber());
        passenger.setPhone(passengerDTO.getPhone());
        passenger.setEmail(passengerDTO.getEmail());
        passenger.setAge(passengerDTO.getAge());

        Passenger savedPassenger = passengerService.addPassenger(passenger);
        return new ResponseEntity<>(savedPassenger, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<Passenger>> getAllPassengers() {
        return ResponseEntity.ok(passengerService.getAllPassengers());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Passenger> getPassengerById(@PathVariable Long id) {
        return ResponseEntity.ok(passengerService.getPassengerById(id));
    }
}