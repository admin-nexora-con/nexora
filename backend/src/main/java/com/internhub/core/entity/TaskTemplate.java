package com.internhub.core.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "task_templates")
public class TaskTemplate {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "domain_id", nullable = false)
    private Domain domain;

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;
    
    private Integer taskOrder; // 1 to 6

    private String difficultyLevel; // BEGINNER, INTERMEDIATE, ADVANCED
    private Integer estimatedCompletionHours;

    // Learning Resources
    @Column(columnDefinition = "TEXT")
    private String youtubeVideoUrls; // Comma separated

    @Column(columnDefinition = "TEXT")
    private String pdfNotesUrls;

    @Column(columnDefinition = "TEXT")
    private String articleUrls;

    @Column(columnDefinition = "TEXT")
    private String sampleProjectUrls;

    @Column(columnDefinition = "TEXT")
    private String githubRepositoryUrls;
}
