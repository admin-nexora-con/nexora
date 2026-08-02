package com.internhub.core.controller;

import com.internhub.core.dto.TaskReviewRequest;
import com.internhub.core.dto.TaskSubmissionRequest;
import com.internhub.core.entity.User;
import com.internhub.core.service.StudentTaskService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/tasks")
@RequiredArgsConstructor
public class StudentTaskController {

    private final StudentTaskService taskService;

    @PostMapping("/{taskId}/submit")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<Void> submitTask(
            @PathVariable Long taskId,
            @RequestBody TaskSubmissionRequest request,
            @AuthenticationPrincipal User currentUser
    ) {
        taskService.submitTask(taskId, currentUser.getId(), request);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{taskId}/review")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> reviewTask(
            @PathVariable Long taskId,
            @RequestBody TaskReviewRequest request,
            @AuthenticationPrincipal User currentUser
    ) {
        taskService.reviewTask(taskId, currentUser.getId(), request);
        return ResponseEntity.ok().build();
    }
}
