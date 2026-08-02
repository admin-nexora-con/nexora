package com.internhub.core.service;

import com.internhub.core.dto.CompanyDto;
import com.internhub.core.entity.Company;
import com.internhub.core.repository.CompanyRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CompanyService {

    private final CompanyRepository repository;

    public CompanyDto createCompany(CompanyDto dto) {
        Company company = Company.builder()
                .name(dto.getName())
                .logoUrl(dto.getLogoUrl())
                .address(dto.getAddress())
                .phone(dto.getPhone())
                .email(dto.getEmail())
                .website(dto.getWebsite())
                .hrName(dto.getHrName())
                .hrSignatureUrl(dto.getHrSignatureUrl())
                .digitalSignatureUrl(dto.getDigitalSignatureUrl())
                .companyStampUrl(dto.getCompanyStampUrl())
                .aboutCompany(dto.getAboutCompany())
                .build();
        
        Company saved = repository.save(company);
        return mapToDto(saved);
    }

    public List<CompanyDto> getAllCompanies() {
        return repository.findAll().stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    public CompanyDto getCompanyById(Long id) {
        return repository.findById(id)
                .map(this::mapToDto)
                .orElseThrow(() -> new RuntimeException("Company not found"));
    }

    public CompanyDto updateCompany(Long id, CompanyDto dto) {
        Company company = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Company not found"));

        company.setName(dto.getName());
        company.setLogoUrl(dto.getLogoUrl());
        company.setAddress(dto.getAddress());
        company.setPhone(dto.getPhone());
        company.setEmail(dto.getEmail());
        company.setWebsite(dto.getWebsite());
        company.setHrName(dto.getHrName());
        company.setHrSignatureUrl(dto.getHrSignatureUrl());
        company.setDigitalSignatureUrl(dto.getDigitalSignatureUrl());
        company.setCompanyStampUrl(dto.getCompanyStampUrl());
        company.setAboutCompany(dto.getAboutCompany());

        return mapToDto(repository.save(company));
    }

    public void deleteCompany(Long id) {
        repository.deleteById(id);
    }

    private CompanyDto mapToDto(Company company) {
        return CompanyDto.builder()
                .id(company.getId())
                .name(company.getName())
                .logoUrl(company.getLogoUrl())
                .address(company.getAddress())
                .phone(company.getPhone())
                .email(company.getEmail())
                .website(company.getWebsite())
                .hrName(company.getHrName())
                .hrSignatureUrl(company.getHrSignatureUrl())
                .digitalSignatureUrl(company.getDigitalSignatureUrl())
                .companyStampUrl(company.getCompanyStampUrl())
                .aboutCompany(company.getAboutCompany())
                .build();
    }
}
