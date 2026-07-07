package com.airline.overbooking.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DashboardStatsDTO {
    private long totalFlights;
    private long totalPassengers;
    private long totalBookings;
    private long totalWaitlisted;
}