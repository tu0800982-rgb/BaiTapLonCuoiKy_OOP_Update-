package com.busbooking.service;

import com.busbooking.dto.ReportResponseDTO;
import org.springframework.stereotype.Component;

@Component
public class DashboardReport implements ReportGenerator {
    private final DashboardService dashboardService;
    public DashboardReport(DashboardService dashboardService) { this.dashboardService = dashboardService; }
    @Override public ReportResponseDTO generate() { return dashboardService.getRevenue(); }
}
