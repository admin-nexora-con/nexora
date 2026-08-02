package com.internhub.core.controller;

import com.internhub.core.dto.InternshipBatchDto;
import com.internhub.core.entity.BatchStatus;
import com.internhub.core.service.InternshipBatchService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/batches")
@RequiredArgsConstructor
public class InternshipBatchController {

    private final InternshipBatchService service;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<InternshipBatchDto> createBatch(@RequestBody InternshipBatchDto dto) {
        return ResponseEntity.ok(service.createBatch(dto));
    }

    @GetMapping
    public ResponseEntity<List<InternshipBatchDto>> getAllBatches() {
        return ResponseEntity.ok(service.getAllBatches());
    }

    @GetMapping("/{id}")
    public ResponseEntity<InternshipBatchDto> getBatchById(@PathVariable Long id) {
        return ResponseEntity.ok(service.getBatchById(id));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<InternshipBatchDto> updateBatch(@PathVariable Long id, @RequestBody InternshipBatchDto dto) {
        return ResponseEntity.ok(service.updateBatch(id, dto));
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> updateBatchStatus(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        BatchStatus status = BatchStatus.valueOf(payload.get("status"));
        service.updateBatchStatus(id, status);
        return ResponseEntity.noContent().build();
    }
}
