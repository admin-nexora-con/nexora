package com.internhub.core.seeder;

import com.internhub.core.entity.Role;
import com.internhub.core.entity.User;
import com.internhub.core.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Optional;

@Component
@RequiredArgsConstructor
@Slf4j
public class AdminSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${admin.email:}")
    private String adminEmail;

    @Value("${admin.password:}")
    private String adminPassword;

    @Override
    public void run(String... args) throws Exception {
        if (adminEmail.isBlank() || adminPassword.isBlank()) {
            log.warn("Admin provisioning skipped: set ADMIN_EMAIL and ADMIN_PASSWORD securely.");
            return;
        }
        if (adminPassword.length() < 16) {
            throw new IllegalStateException("ADMIN_PASSWORD must contain at least 16 characters");
        }
        log.info("Checking if Admin account exists...");

        Optional<User> adminOpt = userRepository.findByEmail(adminEmail);

        if (adminOpt.isEmpty()) {
            log.info("Admin account not found. Creating a new Admin account.");
            
            User admin = User.builder()
                    .firstName("Super")
                    .lastName("Admin")
                    .email(adminEmail)
                    .password(passwordEncoder.encode(adminPassword))
                    .role(Role.ADMIN)
                    .emailVerified(true)
                    .build();

            userRepository.save(admin);
            log.info("Admin account successfully created.");
        } else {
            log.info("Admin account already exists. Skipping creation.");
        }
    }
}
