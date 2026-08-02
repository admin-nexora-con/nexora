package com.internhub.core.repository;

import com.internhub.core.entity.StudentTask;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentTaskRepository extends JpaRepository<StudentTask, Long> {
    List<StudentTask> findByStudentId(Long studentId);
    List<StudentTask> findByStudentIdAndTaskTemplateDomainId(Long studentId, Long domainId);
}
