package com.internhub.core.controller;

import com.internhub.core.entity.Payment;
import com.internhub.core.entity.PaymentStatus;
import com.internhub.core.service.ApprovedCertificateService;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import com.internhub.core.entity.User;
import com.internhub.core.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Optional;

@RestController
@RequestMapping("/api/v1/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentRepository paymentRepository;
    private final ApprovedCertificateService certificateService;

    @GetMapping("/my-certificate")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<byte[]> downloadMyCertificate(@AuthenticationPrincipal User currentUser) {
        if (currentUser == null) throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        Payment payment = paymentRepository.findByStudentId(currentUser.getId())
                .filter(p -> p.getStatus() == PaymentStatus.APPROVED)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.FORBIDDEN, "Payment approval required"));
        byte[] pdf = certificateService.generate(currentUser, payment);
        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"NEXORA_Certificate.pdf\"")
                .header(HttpHeaders.CACHE_CONTROL, "private, no-store")
                .body(pdf);
    }

    @GetMapping("/my-payment")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<?> getMyPayment(@AuthenticationPrincipal User currentUser) {
        Optional<Payment> payment = paymentRepository.findByStudentId(currentUser.getId());
        if (payment.isPresent()) {
            Payment p = payment.get();
            java.util.Map<String, Object> map = new java.util.HashMap<>();
            map.put("id", p.getId());
            map.put("transactionId", p.getTransactionId());
            map.put("status", p.getStatus());
            map.put("amount", p.getAmount());
            map.put("studentDomain", p.getStudentDomain());
            map.put("createdAt", p.getCreatedAt());
            map.put("verifiedAt", p.getVerifiedAt());
            return ResponseEntity.ok(map);
        }
        return ResponseEntity.notFound().build();
    }
}
