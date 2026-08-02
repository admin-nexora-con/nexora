package com.internhub.core.service;

import com.internhub.core.dto.AuthenticationRequest;
import com.internhub.core.dto.AuthenticationResponse;
import com.internhub.core.dto.RegisterRequest;
import com.internhub.core.entity.Role;
import com.internhub.core.entity.User;
import com.internhub.core.repository.UserRepository;
import com.internhub.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthenticationService {

    private final UserRepository repository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public AuthenticationResponse register(RegisterRequest request) {
        if (!request.getPassword().equals(request.getConfirmPassword())) {
            throw new IllegalArgumentException("Passwords do not match");
        }

        if (repository.findByEmail(request.getEmail()).isPresent()) {
            throw new IllegalArgumentException("Email already exists");
        }

        var user = User.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.STUDENT)
                .emailVerified(false)
                .build();
        
        repository.save(user);
        var jwtToken = jwtService.generateToken(user);
        
        return AuthenticationResponse.builder()
                .token(jwtToken)
                .role(user.getRole().name())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .domain(user.getDomain())
                .internshipPeriod(user.getInternshipPeriod())
                .collegeName(user.getCollegeName())
                .profileCompletionPercentage(user.getProfileCompletionPercentage())
                .assignmentLink(user.getAssignmentLink())
                .build();
    }

    public AuthenticationResponse authenticate(AuthenticationRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );
        var user = repository.findByEmail(request.getEmail())
                .orElseThrow();
                
        var jwtToken = jwtService.generateToken(user);
        
        return AuthenticationResponse.builder()
                .token(jwtToken)
                .role(user.getRole().name())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .domain(user.getDomain())
                .internshipPeriod(user.getInternshipPeriod())
                .collegeName(user.getCollegeName())
                .profileCompletionPercentage(user.getProfileCompletionPercentage())
                .assignmentLink(user.getAssignmentLink())
                .build();
    }

    public AuthenticationResponse mockGoogleLogin(RegisterRequest request) {
        var userOpt = repository.findByEmail(request.getEmail());
        User user;

        if (userOpt.isPresent()) {
            user = userOpt.get();
        } else {
            user = User.builder()
                    .firstName(request.getFirstName())
                    .lastName(request.getLastName())
                    .email(request.getEmail())
                    .password(passwordEncoder.encode("google_mock_password"))
                    .role(Role.STUDENT)
                    .emailVerified(true)
                    .build();
            user = repository.save(user);
        }

        var jwtToken = jwtService.generateToken(user);

        return AuthenticationResponse.builder()
                .token(jwtToken)
                .role(user.getRole().name())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .domain(user.getDomain())
                .internshipPeriod(user.getInternshipPeriod())
                .collegeName(user.getCollegeName())
                .profileCompletionPercentage(user.getProfileCompletionPercentage())
                .assignmentLink(user.getAssignmentLink())
                .build();
    }
}
