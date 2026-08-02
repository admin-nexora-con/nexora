package com.internhub.core.dto;

import lombok.Data;

@Data
public class TaskSubmissionRequest {
    private String googleDriveLink;
    private String githubLink;
}
