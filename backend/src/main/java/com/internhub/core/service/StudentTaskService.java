package com.internhub.core.service;

import com.internhub.core.dto.TaskReviewRequest;
import com.internhub.core.dto.TaskSubmissionRequest;
import com.internhub.core.entity.StudentTask;
import com.internhub.core.entity.TaskStatus;
import com.internhub.core.entity.User;
import com.internhub.core.repository.StudentTaskRepository;
import com.internhub.core.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;

@Service
@RequiredArgsConstructor
public class StudentTaskService {

    private final StudentTaskRepository taskRepository;
    private final UserRepository userRepository;

    @Transactional
    public void submitTask(Long taskId, Long studentId, TaskSubmissionRequest request) {
        StudentTask task = taskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found"));

        if (!task.getStudent().getId().equals(studentId)) {
            throw new RuntimeException("Unauthorized access to task");
        }

        if (task.getStatus() == TaskStatus.LOCKED) {
            throw new RuntimeException("Cannot submit a locked task");
        }

        task.setGoogleDriveLink(request.getGoogleDriveLink());
        task.setGithubLink(request.getGithubLink());
        task.setStatus(TaskStatus.SUBMITTED);
        task.setSubmittedAt(LocalDateTime.now());

        taskRepository.save(task);
    }

    @Transactional
    public void reviewTask(Long taskId, Long adminId, TaskReviewRequest request) {
        StudentTask task = taskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found"));

        User admin = userRepository.findById(adminId)
                .orElseThrow(() -> new RuntimeException("Admin not found"));

        task.setStatus(request.getStatus());
        task.setAdminRemarks(request.getAdminRemarks());
        task.setReviewedBy(admin);
        task.setReviewedAt(LocalDateTime.now());

        taskRepository.save(task);

        // Smart Workflow: If approved, unlock the next task
        if (request.getStatus() == TaskStatus.APPROVED) {
            unlockNextTask(task.getStudent().getId(), task.getTaskTemplate().getDomain().getId());
        }
    }

    private void unlockNextTask(Long studentId, Long domainId) {
        List<StudentTask> domainTasks = taskRepository.findByStudentIdAndTaskTemplateDomainId(studentId, domainId);
        
        // Sort by task order to find the next sequential task
        domainTasks.sort(Comparator.comparing(t -> t.getTaskTemplate().getTaskOrder()));

        for (StudentTask t : domainTasks) {
            if (t.getStatus() == TaskStatus.LOCKED) {
                t.setStatus(TaskStatus.PENDING_SUBMISSION);
                taskRepository.save(t);
                break; // Unlock only the immediately next task
            }
        }
    }
}
