package com.internhub.core.service;

import com.internhub.core.entity.Notification;
import com.internhub.core.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository repository;

    public List<Notification> getUserNotifications(Long userId) {
        return repository.findByUserIdAndIsArchivedFalseOrderByCreatedAtDesc(userId);
    }

    public void markAsRead(Long notificationId) {
        repository.findById(notificationId).ifPresent(notification -> {
            notification.setRead(true);
            repository.save(notification);
        });
    }

    public void archive(Long notificationId) {
        repository.findById(notificationId).ifPresent(notification -> {
            notification.setArchived(true);
            repository.save(notification);
        });
    }
}
