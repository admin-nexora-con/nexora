package com.internhub.core.controller;

import com.internhub.core.entity.User;
import com.internhub.core.entity.Role;
import com.internhub.core.repository.NotificationRepository;
import com.internhub.core.repository.OfferLetterRepository;
import com.internhub.core.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.internhub.core.repository.PaymentRepository;
import com.internhub.core.entity.Payment;
import com.internhub.core.entity.PaymentStatus;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/admin")
@RequiredArgsConstructor
public class AdminController {

    private final UserRepository userRepository;
    private final NotificationRepository notificationRepository;
    private final OfferLetterRepository offerLetterRepository;
    private final PaymentRepository paymentRepository;

    @GetMapping("/stats")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getAdminStats() {
        long totalStudents = userRepository.countByRole(Role.STUDENT);
        long totalOfferRequests = offerLetterRepository.countByRequestedAtIsNotNull();
        
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalStudents", totalStudents);
        stats.put("totalRequests", totalOfferRequests);
        
        return ResponseEntity.ok(stats);
    }

    @GetMapping("/students")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getAllStudents() {
        return ResponseEntity.ok(userRepository.findByRole(Role.STUDENT));
    }

    @GetMapping("/notifications")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getAdminNotifications(@AuthenticationPrincipal User admin) {
        return ResponseEntity.ok(notificationRepository.findByUserIdAndIsArchivedFalseOrderByCreatedAtDesc(admin.getId()));
    }

    @GetMapping("/payments/pending")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getPendingPayments() {
        try {
            java.util.List<Payment> payments = paymentRepository.findByStatusOrderByCreatedAtDesc(PaymentStatus.PENDING_VERIFICATION);
            java.util.List<Map<String, Object>> response = payments.stream().map(p -> {
                Map<String, Object> map = new HashMap<>();
                map.put("id", p.getId());
                
                Map<String, Object> student = new HashMap<>();
                if (p.getStudent() != null) {
                    student.put("firstName", p.getStudent().getFirstName());
                    student.put("lastName", p.getStudent().getLastName());
                }
                map.put("student", student);
                map.put("studentDomain", p.getStudentDomain());
                map.put("transactionId", p.getTransactionId());
                map.put("amount", p.getAmount());
                map.put("status", p.getStatus());
                map.put("createdAt", p.getCreatedAt());
                return map;
            }).toList();
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body(e.getMessage() + " | Cause: " + (e.getCause() != null ? e.getCause().getMessage() : "none"));
        }
    }

    @PostMapping("/payments/{id}/approve")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> approvePayment(@PathVariable Long id, @AuthenticationPrincipal User admin) {
        Payment payment = paymentRepository.findById(id).orElseThrow(() -> new RuntimeException("Payment not found"));
        payment.setStatus(PaymentStatus.APPROVED);
        payment.setVerifiedBy(admin);
        payment.setVerifiedAt(java.time.LocalDateTime.now());
        paymentRepository.save(payment);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/payments/{id}/decline")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> declinePayment(@PathVariable Long id, @AuthenticationPrincipal User admin) {
        Payment payment = paymentRepository.findById(id).orElseThrow(() -> new RuntimeException("Payment not found"));
        payment.setStatus(PaymentStatus.REJECTED);
        payment.setVerifiedBy(admin);
        payment.setVerifiedAt(java.time.LocalDateTime.now());
        paymentRepository.save(payment);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/stats/users-by-month")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getUsersGraphData() {
        // Simplified: return an array of the last 6 months with mock or real counts.
        // We will just generate basic data here since grouping by month in native JPA is dialect-specific.
        java.util.List<Map<String, Object>> data = new java.util.ArrayList<>();
        
        java.time.YearMonth current = java.time.YearMonth.now();
        for (int i = 5; i >= 0; i--) {
            java.time.YearMonth ym = current.minusMonths(i);
            java.time.LocalDateTime start = ym.atDay(1).atStartOfDay();
            java.time.LocalDateTime end = ym.atEndOfMonth().atTime(23, 59, 59);
            
            // In a real app we'd do a Count query with date between
            long count = userRepository.findAll().stream()
                .filter(u -> u.getCreatedAt() != null && !u.getCreatedAt().isBefore(start) && !u.getCreatedAt().isAfter(end))
                .count();
                
            Map<String, Object> point = new HashMap<>();
            point.put("month", ym.getMonth().toString().substring(0, 3));
            point.put("users", count);
            data.add(point);
        }
        
        return ResponseEntity.ok(data);
    }
}
