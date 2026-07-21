package com.busbooking.controller;

import com.busbooking.dto.ApiResponse;
import com.busbooking.dto.DashboardResponseDTO;
import com.busbooking.dto.ReportResponseDTO;
import com.busbooking.service.DashboardService;
import com.busbooking.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/staff")
public class DashboardController {
    private final DashboardService dashboardService;
    private final AuthService authService;
    public DashboardController(DashboardService dashboardService, AuthService authService) { this.dashboardService = dashboardService; this.authService = authService; }
    @GetMapping("/dashboard") public ResponseEntity<ApiResponse<DashboardResponseDTO>> getDashboard(@org.springframework.web.bind.annotation.RequestHeader(value = "X-Session-Token", required = false) String token) { authService.requireAdmin(token); return ResponseEntity.ok(ApiResponse.success("Dashboard retrieved successfully", dashboardService.getDashboard())); }
    @GetMapping("/report") public ResponseEntity<ApiResponse<ReportResponseDTO>> getReport(@org.springframework.web.bind.annotation.RequestHeader(value = "X-Session-Token", required = false) String token) { authService.requireAdmin(token); return ResponseEntity.ok(ApiResponse.success("Report retrieved successfully", dashboardService.getRevenue())); }
}
