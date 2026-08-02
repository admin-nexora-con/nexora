package com.internhub.core.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class CompanyDto {
    private Long id;
    private String name;
    private String logoUrl;
    private String address;
    private String phone;
    private String email;
    private String website;
    private String hrName;
    private String hrSignatureUrl;
    private String digitalSignatureUrl;
    private String companyStampUrl;
    private String aboutCompany;
}
