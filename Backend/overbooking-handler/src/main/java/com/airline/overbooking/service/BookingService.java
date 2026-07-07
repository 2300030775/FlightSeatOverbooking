package com.airline.overbooking.service;

import com.airline.overbooking.dto.BookingRequestDTO;
import com.airline.overbooking.dto.BookingResponseDTO;
import com.airline.overbooking.entity.Booking;
import com.airline.overbooking.entity.Flight;
import com.airline.overbooking.entity.Passenger;
import com.airline.overbooking.entity.Waitlist;
import com.airline.overbooking.exception.ResourceNotFoundException;
import com.airline.overbooking.repository.BookingRepository;
import com.airline.overbooking.repository.FlightRepository;
import com.airline.overbooking.repository.PassengerRepository;
import com.airline.overbooking.repository.WaitlistRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final FlightRepository flightRepository;
    private final PassengerRepository passengerRepository;
    private final WaitlistRepository waitlistRepository;

    @Transactional
    public BookingResponseDTO bookSeat(BookingRequestDTO request) {
        Flight flight = flightRepository.findById(request.getFlightId())
                .orElseThrow(() -> new ResourceNotFoundException("Flight not found"));
        Passenger passenger = passengerRepository.findById(request.getPassengerId())
                .orElseThrow(() -> new ResourceNotFoundException("Passenger not found"));

        if (flight.getAvailableSeats() > 0) {
            // Confirm Booking
            flight.setAvailableSeats(flight.getAvailableSeats() - 1);
            flightRepository.save(flight);

            Booking booking = new Booking();
            booking.setFlight(flight);
            booking.setPassenger(passenger);
            booking.setBookingStatus("CONFIRMED");
            booking.setPaymentStatus("SUCCESS");
            Booking savedBooking = bookingRepository.save(booking);

            return mapToResponseDTO(savedBooking);
        } else {
            // Automatic Overbooking Handler -> Add to Waitlist
            Waitlist waitlist = new Waitlist();
            waitlist.setFlight(flight);
            waitlist.setPassenger(passenger);
            waitlistRepository.save(waitlist);

            BookingResponseDTO response = new BookingResponseDTO();
            response.setFlightId(flight.getId());
            response.setFlightNumber(flight.getFlightNumber());
            response.setPassengerId(passenger.getId());
            response.setPassengerName(passenger.getName());
            response.setBookingStatus("WAITLISTED");
            response.setPaymentStatus("PENDING");
            response.setBookingDate(LocalDateTime.now());
            return response;
        }
    }

    @Transactional
    public String cancelBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

        if ("CANCELLED".equals(booking.getBookingStatus())) {
            return "Booking is already cancelled.";
        }

        booking.setBookingStatus("CANCELLED");
        booking.setPaymentStatus("REFUNDED");
        bookingRepository.save(booking);

        Flight flight = booking.getFlight();

        // Check waitlist queue
        List<Waitlist> waitlistQueue = waitlistRepository.findByFlightIdOrderByRequestDateAsc(flight.getId());

        if (!waitlistQueue.isEmpty()) {
            // Automatic Promotion from Waitlist
            Waitlist promotedWaitlist = waitlistQueue.get(0);
            Passenger promotedPassenger = promotedWaitlist.getPassenger();

            Booking newBooking = new Booking();
            newBooking.setFlight(flight);
            newBooking.setPassenger(promotedPassenger);
            newBooking.setBookingStatus("CONFIRMED");
            newBooking.setPaymentStatus("SUCCESS");
            bookingRepository.save(newBooking);

            waitlistRepository.delete(promotedWaitlist);
            return "Booking cancelled. Seat automatically reassigned to waitlisted passenger: " + promotedPassenger.getName();
        } else {
            // No one in waitlist, increase available seats
            flight.setAvailableSeats(flight.getAvailableSeats() + 1);
            flightRepository.save(flight);
            return "Booking cancelled successfully. Seat is now available.";
        }
    }

    public List<BookingResponseDTO> getAllBookings() {
        return bookingRepository.findAll().stream()
                .map(this::mapToResponseDTO)
                .collect(Collectors.toList());
    }

    private BookingResponseDTO mapToResponseDTO(Booking booking) {
        BookingResponseDTO dto = new BookingResponseDTO();
        dto.setId(booking.getId());
        dto.setFlightId(booking.getFlight().getId());
        dto.setFlightNumber(booking.getFlight().getFlightNumber());
        dto.setPassengerId(booking.getPassenger().getId());
        dto.setPassengerName(booking.getPassenger().getName());
        dto.setBookingStatus(booking.getBookingStatus());
        dto.setPaymentStatus(booking.getPaymentStatus());
        dto.setBookingDate(booking.getBookingDate());
        return dto;
    }
}