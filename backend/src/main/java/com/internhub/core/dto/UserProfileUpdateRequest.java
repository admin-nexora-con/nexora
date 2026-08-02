package com.internhub.core.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserProfileUpdateRequest {
    private String domain;
    private String internshipPeriod;
    private String collegeName;
    private String linkedinUrl;
    private String githubUrl;
    private String skills;
    private String assignmentLink;
}
