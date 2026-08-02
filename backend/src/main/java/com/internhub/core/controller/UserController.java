package com.internhub.core.controller;

import com.internhub.core.dto.UserProfileUpdateRequest;
import com.internhub.core.entity.User;
import com.internhub.core.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import com.internhub.core.repository.OfferLetterRepository;

@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;
    private final OfferLetterRepository offerLetterRepository;

    @PutMapping("/profile")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<User> updateProfile(
            @RequestBody UserProfileUpdateRequest request,
            @AuthenticationPrincipal User currentUser
    ) {
        User updatedUser = userService.updateProfile(currentUser.getId(), request);
        return ResponseEntity.ok(updatedUser);
    }

    @GetMapping("/my-offer")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<?> getMyOfferLetter(@AuthenticationPrincipal User currentUser) {
        return offerLetterRepository.findByStudentId(currentUser.getId())
                .map(ol -> ResponseEntity.ok(ol))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/request-offer")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<?> requestOfferLetter(@AuthenticationPrincipal User currentUser) {
        com.internhub.core.entity.OfferLetter ol = userService.requestOfferLetter(currentUser.getId());
        return ResponseEntity.ok(ol);
    }

    @PostMapping("/submit-payment")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<?> submitPayment(
            @RequestParam String transactionId,
            @AuthenticationPrincipal User currentUser
    ) {
        try {
            userService.submitPayment(currentUser.getId(), transactionId);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body(e.getMessage() + " | Cause: " + (e.getCause() != null ? e.getCause().getMessage() : "none"));
        }
    }

    @PostMapping("/test-post")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<?> testPost() {
        return ResponseEntity.ok("POST works");
    }
}
