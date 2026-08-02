package com.internhub.core.service;

import com.internhub.core.dto.UserProfileUpdateRequest;
import com.internhub.core.entity.OfferLetter;
import com.internhub.core.entity.User;
import com.internhub.core.repository.OfferLetterRepository;
import com.internhub.core.repository.UserRepository;
import com.internhub.core.repository.PaymentRepository;
import com.internhub.core.entity.Payment;
import com.internhub.core.entity.PaymentStatus;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final OfferLetterRepository offerLetterRepository;
    private final PdfGenerationService pdfGenerationService;
    private final com.internhub.core.repository.NotificationRepository notificationRepository;
    private final PaymentRepository paymentRepository;

    public User updateProfile(Long userId, UserProfileUpdateRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        if (request.getDomain() != null) user.setDomain(request.getDomain());
        if (request.getInternshipPeriod() != null) user.setInternshipPeriod(request.getInternshipPeriod());
        if (request.getCollegeName() != null) user.setCollegeName(request.getCollegeName());
        if (request.getLinkedinUrl() != null) user.setLinkedinUrl(request.getLinkedinUrl());
        if (request.getGithubUrl() != null) user.setGithubUrl(request.getGithubUrl());
        if (request.getSkills() != null) user.setSkills(request.getSkills());
        if (request.getAssignmentLink() != null) user.setAssignmentLink(request.getAssignmentLink());

        int filledFields = 0;
        int totalFields = 5;

        if (user.getFirstName() != null && !user.getFirstName().isEmpty()) filledFields++;
        if (user.getLastName() != null && !user.getLastName().isEmpty()) filledFields++;
        if (user.getEmail() != null && !user.getEmail().isEmpty()) filledFields++;
        if (user.getDomain() != null && !user.getDomain().isEmpty()) filledFields++;
        if (user.getInternshipPeriod() != null && !user.getInternshipPeriod().isEmpty()) filledFields++;
        
        int completion = (int) ((filledFields / (double) totalFields) * 100);
        user.setProfileCompletionPercentage(completion);
        
        final User savedUser = userRepository.save(user);

        // Automatically Generate Offer Letter if domain is selected and it hasn't been generated yet
        if (savedUser.getDomain() != null && !savedUser.getDomain().isEmpty()) {
            OfferLetter ol = offerLetterRepository.findByStudentId(savedUser.getId())
                    .orElseGet(() -> OfferLetter.builder()
                        .offerLetterId("OL-" + LocalDate.now().getYear() + "-" + String.format("%06d", savedUser.getId()))
                        .student(savedUser)
                        .studentName(savedUser.getFirstName() + " " + savedUser.getLastName())
                        .startDate(LocalDate.now())
                        .endDate(LocalDate.now().plusMonths(
                                savedUser.getInternshipPeriod() != null && savedUser.getInternshipPeriod().contains("6") ? 6 :
                                savedUser.getInternshipPeriod() != null && savedUser.getInternshipPeriod().contains("3") ? 3 : 1
                        ))
                        .issueDate(LocalDate.now())
                        .status("GENERATED")
                        .build());
            
            ol.setDomain(savedUser.getDomain());
            ol.setInternshipPeriod(savedUser.getInternshipPeriod());

            String pdfUrl = pdfGenerationService.generateOfferLetterPdf(ol, savedUser);
            ol.setPdfUrl(pdfUrl);
            offerLetterRepository.save(ol);
        }
        
        return user;
    }

    public OfferLetter requestOfferLetter(Long userId) {
        OfferLetter ol = offerLetterRepository.findByStudentId(userId)
                .orElseThrow(() -> new RuntimeException("Offer letter not generated yet"));
        
        ol.setRequestedAt(java.time.LocalDateTime.now());
        offerLetterRepository.save(ol);

        notifyAdmins("Offer Letter Requested", "Student " + ol.getStudentName() + " has requested their offer letter.");
        
        return ol;
    }

    public void submitPayment(Long userId, String transactionId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
                
        Payment payment = Payment.builder()
                .student(user)
                .studentDomain(user.getDomain() != null ? user.getDomain() : "Intern")
                .amount(new java.math.BigDecimal("100.00"))
                .transactionId(transactionId)
                .status(PaymentStatus.PENDING_VERIFICATION)
                .build();
                
        paymentRepository.save(payment);
        
        notifyAdmins("Payment Submitted", "Student " + user.getFirstName() + " " + user.getLastName() + " submitted payment. Transaction ID: " + transactionId);
    }

    private void notifyAdmins(String title, String message) {
        java.util.List<User> admins = userRepository.findByRole(com.internhub.core.entity.Role.ADMIN);
        for (User admin : admins) {
            com.internhub.core.entity.Notification notification = com.internhub.core.entity.Notification.builder()
                    .user(admin)
                    .title(title)
                    .message(message)
                    .type("INFO")
                    .build();
            notificationRepository.save(notification);
        }
    }
}
