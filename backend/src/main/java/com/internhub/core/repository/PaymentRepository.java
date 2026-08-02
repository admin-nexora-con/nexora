package com.internhub.core.repository;

import com.internhub.core.entity.Payment;
import com.internhub.core.entity.PaymentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {
    Optional<Payment> findByStudentId(Long studentId);
    List<Payment> findByStatusOrderByCreatedAtDesc(PaymentStatus status);
}
