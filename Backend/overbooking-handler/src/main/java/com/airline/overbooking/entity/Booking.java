package com.airline.overbooking.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "bookings")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // A booking must be associated with exactly one flight
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "flight_id", nullable = false)
    private Flight flight;

    // A booking must be associated with exactly one passenger
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "passenger_id", nullable = false)
    private Passenger passenger;

    @Column(nullable = false)
    private String bookingStatus; // e.g., CONFIRMED, CANCELLED, WAITLISTED

    @Column(nullable = false)
    private String paymentStatus; // e.g., PENDING, SUCCESS, REFUNDED

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime bookingDate;

}