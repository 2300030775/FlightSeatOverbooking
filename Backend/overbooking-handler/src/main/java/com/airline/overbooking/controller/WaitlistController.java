package com.airline.overbooking.controller;

import com.airline.overbooking.entity.Waitlist;
import com.airline.overbooking.service.WaitlistService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/waitlist")
@CrossOrigin("*")
@RequiredArgsConstructor
public class WaitlistController {

    private final WaitlistService waitlistService;

    @GetMapping
    public ResponseEntity<List<Waitlist>> getAllWaitlist() {
        return ResponseEntity.ok(waitlistService.getAllWaitlists());
    }

    @GetMapping("/flight/{flightId}")
    public ResponseEntity<List<Waitlist>> getWaitlistByFlight(@PathVariable Long flightId) {
        return ResponseEntity.ok(waitlistService.getWaitlistByFlight(flightId));
    }
}