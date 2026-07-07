package com.airline.overbooking.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class BookingResponseDTO {
    private Long id;
    private Long flightId;
    private String flightNumber;
    private Long passengerId;
    private String passengerName;
    private String bookingStatus;
    private String paymentStatus;
    private LocalDateTime bookingDate;
}