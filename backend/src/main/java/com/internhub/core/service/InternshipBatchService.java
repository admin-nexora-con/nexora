package com.internhub.core.service;

import com.internhub.core.dto.InternshipBatchDto;
import com.internhub.core.entity.BatchStatus;
import com.internhub.core.entity.InternshipBatch;
import com.internhub.core.repository.InternshipBatchRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class InternshipBatchService {

    private final InternshipBatchRepository repository;

    public InternshipBatchDto createBatch(InternshipBatchDto dto) {
        InternshipBatch batch = InternshipBatch.builder()
                .name(dto.getName())
                .startDate(dto.getStartDate())
                .endDate(dto.getEndDate())
                .allowedDomains(dto.getAllowedDomains())
                .capacity(dto.getCapacity())
                .enrolledStudentsCount(0)
                .status(dto.getStatus() != null ? dto.getStatus() : BatchStatus.UPCOMING)
                .build();
        
        return mapToDto(repository.save(batch));
    }

    public List<InternshipBatchDto> getAllBatches() {
        return repository.findAll().stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    public InternshipBatchDto getBatchById(Long id) {
        return repository.findById(id)
                .map(this::mapToDto)
                .orElseThrow(() -> new RuntimeException("Batch not found"));
    }

    public InternshipBatchDto updateBatch(Long id, InternshipBatchDto dto) {
        InternshipBatch batch = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Batch not found"));

        batch.setName(dto.getName());
        batch.setStartDate(dto.getStartDate());
        batch.setEndDate(dto.getEndDate());
        batch.setAllowedDomains(dto.getAllowedDomains());
        batch.setCapacity(dto.getCapacity());
        if (dto.getStatus() != null) {
            batch.setStatus(dto.getStatus());
        }

        return mapToDto(repository.save(batch));
    }

    public void updateBatchStatus(Long id, BatchStatus status) {
        InternshipBatch batch = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Batch not found"));
        batch.setStatus(status);
        repository.save(batch);
    }

    private InternshipBatchDto mapToDto(InternshipBatch batch) {
        return InternshipBatchDto.builder()
                .id(batch.getId())
                .name(batch.getName())
                .startDate(batch.getStartDate())
                .endDate(batch.getEndDate())
                .allowedDomains(batch.getAllowedDomains())
                .capacity(batch.getCapacity())
                .enrolledStudentsCount(batch.getEnrolledStudentsCount())
                .status(batch.getStatus())
                .build();
    }
}
