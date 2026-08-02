package com.internhub.core.repository;

import com.internhub.core.entity.OfferLetter;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface OfferLetterRepository extends JpaRepository<OfferLetter, Long> {
    Optional<OfferLetter> findByOfferLetterId(String offerLetterId);
    Optional<OfferLetter> findByStudentId(Long studentId);
    long countByRequestedAtIsNotNull();
}
