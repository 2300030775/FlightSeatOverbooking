package com.airline.overbooking.service;

import com.airline.overbooking.entity.Waitlist;
import com.airline.overbooking.repository.WaitlistRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class WaitlistService {
    
    private final WaitlistRepository waitlistRepository;

    public List<Waitlist> getWaitlistByFlight(Long flightId) {
        return waitlistRepository.findByFlightIdOrderByRequestDateAsc(flightId);
    }

    public List<Waitlist> getAllWaitlists() {
        return waitlistRepository.findAll();
    }
}