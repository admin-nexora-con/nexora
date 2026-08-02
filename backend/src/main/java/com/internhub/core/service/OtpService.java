package com.internhub.core.service;

import com.internhub.core.dto.AuthenticationResponse;
import com.internhub.core.dto.OtpRequest;
import com.internhub.core.dto.OtpVerifyRequest;
import com.internhub.core.entity.Role;
import com.internhub.core.entity.User;
import com.internhub.core.repository.UserRepository;
import com.internhub.security.JwtService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.Optional;
import java.util.Random;
import java.util.concurrent.ConcurrentHashMap;

@Service
@RequiredArgsConstructor
@Slf4j
public class OtpService {

    private final UserRepository repository;
    private final JwtService jwtService;
    private final PasswordEncoder passwordEncoder;

    // Temporary in-memory cache for OTPs (MobileNumber -> OTP)
    // In production, use Redis with expiration
    private final Map<String, String> otpCache = new ConcurrentHashMap<>();

    public void sendOtp(OtpRequest request) {
        // Generate 6 digit OTP
        String otp = String.format("%06d", new Random().nextInt(999999));
        
        // Cache it
        otpCache.put(request.getMobileNumber(), otp);
        
        // MOCK: Print to console instead of sending real SMS
        log.info("========================================");
        log.info("MOCK SMS SERVICE - DO NOT USE IN PROD");
        log.info("Sending OTP: {} to Mobile: {}", otp, request.getMobileNumber());
        log.info("========================================");
    }

    public AuthenticationResponse verifyOtp(OtpVerifyRequest request) {
        String cachedOtp = otpCache.get(request.getMobileNumber());
        
        if (cachedOtp == null || !cachedOtp.equals(request.getOtpCode())) {
            throw new RuntimeException("Invalid or expired OTP");
        }

        // OTP is valid. Clear from cache.
        otpCache.remove(request.getMobileNumber());

        // Find user by mobile, or create new
        Optional<User> userOpt = repository.findByMobileNumber(request.getMobileNumber());
        User user;
        
        if (userOpt.isPresent()) {
            user = userOpt.get();
        } else {
            // Register new user via OTP
            user = User.builder()
                    .firstName("User")
                    .lastName(request.getMobileNumber().substring(Math.max(0, request.getMobileNumber().length() - 4)))
                    .email(request.getMobileNumber() + "@internhub.app")
                    .mobileNumber(request.getMobileNumber())
                    .password(passwordEncoder.encode(request.getOtpCode())) // Dummy password
                    .role(Role.STUDENT)
                    .emailVerified(true) // Phone verified instead
                    .build();
            user = repository.save(user);
        }

        var jwtToken = jwtService.generateToken(user);
        
        return AuthenticationResponse.builder()
                .token(jwtToken)
                .role(user.getRole().name())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .build();
    }
}
