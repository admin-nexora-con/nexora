package com.internhub.core.controller;

import com.internhub.core.entity.Certificate;
import com.internhub.core.entity.OfferLetter;
import com.internhub.core.repository.CertificateRepository;
import com.internhub.core.repository.OfferLetterRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.MalformedURLException;
import java.nio.file.Path;
import java.nio.file.Paths;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
public class PublicController {

    private final OfferLetterRepository offerLetterRepository;
    private final CertificateRepository certificateRepository;

    @GetMapping("/verify-offer/{offerId}")
    public ResponseEntity<?> verifyOffer(@PathVariable String offerId) {
        return offerLetterRepository.findByOfferLetterId(offerId)
                .map(ol -> ResponseEntity.ok(ol))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/verify/{certId}")
    public ResponseEntity<?> verifyCertificate(@PathVariable String certId) {
        return certificateRepository.findByCertificateId(certId)
                .map(cert -> ResponseEntity.ok(cert))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/documents/download/{filename:.+}")
    public ResponseEntity<Resource> downloadDocument(@PathVariable String filename) {
        try {
            Path file = Paths.get("data/documents/").resolve(filename);
            Resource resource = new UrlResource(file.toUri());

            if (resource.exists() || resource.isReadable()) {
                return ResponseEntity.ok()
                        .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + resource.getFilename() + "\"")
                        .contentType(MediaType.APPLICATION_PDF)
                        .body(resource);
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (MalformedURLException e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}
