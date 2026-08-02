package com.internhub.core.dto;

import lombok.Data;
import com.internhub.core.entity.TaskStatus;

@Data
public class TaskReviewRequest {
    private TaskStatus status; // APPROVED or REJECTED
    private String adminRemarks;
}
