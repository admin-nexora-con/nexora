package com.internhub.core.service;

import com.internhub.core.entity.Payment;
import com.internhub.core.entity.User;
import com.itextpdf.io.image.ImageDataFactory;
import com.itextpdf.kernel.colors.DeviceRgb;
import com.itextpdf.kernel.geom.PageSize;
import com.itextpdf.kernel.pdf.PdfDocument;
import com.itextpdf.kernel.pdf.PdfWriter;
import com.itextpdf.kernel.pdf.canvas.PdfCanvas;
import com.itextpdf.kernel.font.PdfFont;
import com.itextpdf.kernel.font.PdfFontFactory;
import com.itextpdf.io.font.constants.StandardFonts;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.util.Base64;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

@Service
public class ApprovedCertificateService {
    private static final float W = 1123, H = 794;
    private static final DeviceRgb NAVY = new DeviceRgb(11,29,58);
    private static final DeviceRgb WHITE = new DeviceRgb(255,255,255);

    private void cover(PdfCanvas canvas, float x, float top, float width, float height, DeviceRgb color) {
        canvas.saveState().setFillColor(color).rectangle(x,H-top-height,width,height).fill().restoreState();
    }
    private void centered(PdfCanvas canvas, PdfFont font, String text, float size, float x, float top, float width, DeviceRgb color) {
        text = text.replaceAll("[\\p{Cntrl}]", " ");
        if (text.isBlank()) return;
        while (font.getWidth(text,size)>width-10 && size>5) size-=0.5f;
        canvas.beginText().setFontAndSize(font,size).setFillColor(color)
              .moveText(x+(width-font.getWidth(text,size))/2,H-top).showText(text).endText();
    }
    public byte[] generate(User student, Payment payment) {
        try (InputStream in = new ClassPathResource("certificate-template.base64").getInputStream();
             ByteArrayOutputStream output = new ByteArrayOutputStream()) {
            byte[] artwork = Base64.getMimeDecoder().decode(in.readAllBytes());
            try (PdfDocument pdf = new PdfDocument(new PdfWriter(output))) {
                PdfCanvas c = new PdfCanvas(pdf.addNewPage(new PageSize(W,H)));
                c.addImageFittedIntoRectangle(ImageDataFactory.create(artwork), new com.itextpdf.kernel.geom.Rectangle(0,0,W,H), false);
                PdfFont regular=PdfFontFactory.createFont(StandardFonts.HELVETICA);
                PdfFont bold=PdfFontFactory.createFont(StandardFonts.HELVETICA_BOLD);
                PdfFont serif=PdfFontFactory.createFont(StandardFonts.TIMES_BOLD);
                LocalDate issue=payment.getVerifiedAt()!=null?payment.getVerifiedAt().toLocalDate():LocalDate.now();
                LocalDate start=student.getCreatedAt()!=null?student.getCreatedAt().toLocalDate():issue;
                int months=1;
                try { months=Math.max(1,Math.min(12,Integer.parseInt(student.getInternshipPeriod().split(" ")[0]))); } catch(Exception ignored) {}
                DateTimeFormatter fmt=DateTimeFormatter.ofPattern("dd-MM-yyyy");
                cover(c,928,40,150,60,NAVY);
                centered(c,regular,"CERTIFICATE ID",10,928,59,150,WHITE);
                centered(c,bold,"NXR"+issue.getYear()+String.format("%03d",student.getId()),14,928,83,150,WHITE);
                cover(c,111,350,901,75,WHITE);
                centered(c,serif,(student.getFirstName()+" "+student.getLastName()).toUpperCase(java.util.Locale.ROOT),42,111,401,901,NAVY);
                cover(c,211,440,701,90,WHITE);
                centered(c,regular,"For successfully completing the NEXORA Internship as a "+payment.getStudentDomain()+" Intern.",15,211,464,701,NAVY);
                centered(c,regular,"This certificate is awarded for dedication, hard work,",15,211,490,701,NAVY);
                centered(c,regular,"and commitment to excellence.",15,211,514,701,NAVY);
                cover(c,150,615,250,30,WHITE); cover(c,713,615,250,30,WHITE);
                centered(c,bold,start.format(fmt),16,150,636,250,NAVY);
                centered(c,bold,start.plusMonths(months).format(fmt),16,713,636,250,NAVY);
            }
            return output.toByteArray();
        } catch(Exception ex) { throw new IllegalStateException("Unable to generate certificate PDF",ex); }
    }
}
