package com.internhub.core.service;

import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EmailSchedulerService {

    private static final Logger log = LoggerFactory.getLogger(EmailSchedulerService.class);

    // Runs every day at 10 AM to check for tasks due in 7, 3, or 1 days
    @Scheduled(cron = "0 0 10 * * ?")
    public void sendDeadlineReminders() {
        log.info("Running scheduled job: sendDeadlineReminders");
        // TODO: Query StudentTasks with dueDates 7/3/1 days away and trigger email service
    }

    // Runs every day at 12 PM to remind about pending certificate payments
    @Scheduled(cron = "0 0 12 * * ?")
    public void sendPaymentReminders() {
        log.info("Running scheduled job: sendPaymentReminders");
        // TODO: Query completed domains with pending payments
    }
    
    // Runs every hour to process the email queue
    @Scheduled(fixedRate = 3600000)
    public void processEmailQueue() {
        log.info("Processing email queue for notifications");
        // TODO: Process pending automated emails (Task approvals, etc.)
    }
}
