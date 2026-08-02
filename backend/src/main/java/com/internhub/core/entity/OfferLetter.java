package com.internhub.core.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "offer_letters")
public class OfferLetter {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true, nullable = false)
    private String offerLetterId; // e.g. OL-2026-000001
    
    @JsonIgnore
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_id", nullable = false)
    private User student;
    
    private String studentName;
    private String domain;
    private String internshipPeriod;
    
    private LocalDate startDate;
    private LocalDate endDate;
    private LocalDate issueDate;
    
    @Column(columnDefinition = "TEXT")
    private String pdfUrl; // Could be local path or S3 URL
    
    private String status; // GENERATED, EMAILED
    
    private LocalDateTime requestedAt;
    
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
