package com.internhub;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class InternHubApplication {
    public static void main(String[] args) {
        SpringApplication.run(InternHubApplication.class, args);
    }
}
