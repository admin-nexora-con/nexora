package com.internhub.core.controller;

import com.internhub.core.dto.AuthenticationRequest;
import com.internhub.core.dto.AuthenticationResponse;
import com.internhub.core.dto.RegisterRequest;
import com.internhub.core.dto.OtpRequest;
import com.internhub.core.dto.OtpVerifyRequest;
import com.internhub.core.service.OtpService;
import com.internhub.core.service.AuthenticationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthenticationController {

    private final AuthenticationService service;
    private final OtpService otpService;

    @PostMapping("/otp/send")
    public ResponseEntity<String> sendOtp(@RequestBody OtpRequest request) {
        otpService.sendOtp(request);
        return ResponseEntity.ok("OTP sent successfully");
    }

    @PostMapping("/otp/verify")
    public ResponseEntity<AuthenticationResponse> verifyOtp(@RequestBody OtpVerifyRequest request) {
        return ResponseEntity.ok(otpService.verifyOtp(request));
    }

    @PostMapping("/google/mock")
    public ResponseEntity<AuthenticationResponse> mockGoogleLogin(@RequestBody RegisterRequest request) {
        // Simulates receiving a verified Google profile
        return ResponseEntity.ok(service.mockGoogleLogin(request));
    }

    @PostMapping("/register")
    public ResponseEntity<AuthenticationResponse> register(
            @RequestBody RegisterRequest request
    ) {
        return ResponseEntity.ok(service.register(request));
    }

    @PostMapping("/authenticate")
    public ResponseEntity<AuthenticationResponse> authenticate(
            @RequestBody AuthenticationRequest request
    ) {
        return ResponseEntity.ok(service.authenticate(request));
    }

    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<String> handleIllegalArgumentException(IllegalArgumentException e) {
        return ResponseEntity.badRequest().body(e.getMessage());
    }
}
