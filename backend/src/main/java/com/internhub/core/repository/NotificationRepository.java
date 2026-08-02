package com.internhub.core.repository;

import com.internhub.core.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findByUserIdAndIsArchivedFalseOrderByCreatedAtDesc(Long userId);
    long countByUserIdAndIsReadFalseAndIsArchivedFalse(Long userId);
}
