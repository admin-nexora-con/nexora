package com.internhub.core.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AuthenticationResponse {
    private String token;
    private String role;
    private String firstName;
    private String lastName;
    private String domain;
    private String internshipPeriod;
    private String collegeName;
    private Integer profileCompletionPercentage;
    private String assignmentLink;
}
