package com.internhub.core.ai;

import java.util.List;

/**
 * Placeholder Architecture for Future AI Features.
 * 
 * 1. AI Chatbot
 * 2. AI Task Evaluation
 * 3. AI Resume Review
 * 4. AI Skill Recommendation
 * 5. AI Internship Recommendation
 */
public interface AiRecommendationService {
    
    String evaluateTaskSubmission(String githubRepoLink);
    
    List<String> recommendSkillsBasedOnResume(String resumeText);
    
    String chatWithInternHubAssistant(String prompt, Long studentId);
}
