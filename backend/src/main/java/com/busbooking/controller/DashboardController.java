package com.busbooking.controller;

import com.busbooking.dto.ApiResponse;
import com.busbooking.dto.DashboardResponseDTO;
import com.busbooking.dto.ReportResponseDTO;
import com.busbooking.service.DashboardService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/staff")
public class DashboardController {
    private final DashboardService dashboardService;
    public DashboardController(DashboardService dashboardService) { this.dashboardService = dashboardService; }
    @GetMapping("/dashboard") public ResponseEntity<ApiResponse<DashboardResponseDTO>> getDashboard() { return ResponseEntity.ok(ApiResponse.success("Dashboard retrieved successfully", dashboardService.getDashboard())); }
    @GetMapping("/report") public ResponseEntity<ApiResponse<ReportResponseDTO>> getReport() { return ResponseEntity.ok(ApiResponse.success("Report retrieved successfully", dashboardService.getRevenue())); }
}
