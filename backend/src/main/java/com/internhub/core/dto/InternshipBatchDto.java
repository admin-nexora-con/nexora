package com.internhub.core.dto;

import com.internhub.core.entity.BatchStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class InternshipBatchDto {
    private Long id;
    private String name;
    private LocalDate startDate;
    private LocalDate endDate;
    private String allowedDomains;
    private Integer capacity;
    private Integer enrolledStudentsCount;
    private BatchStatus status;
}
