package com.internhub.core.repository;

import com.internhub.core.entity.InternshipBatch;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface InternshipBatchRepository extends JpaRepository<InternshipBatch, Long> {
}
