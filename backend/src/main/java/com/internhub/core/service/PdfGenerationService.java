package com.internhub.core.service;

import com.google.zxing.BarcodeFormat;
import com.google.zxing.client.j2se.MatrixToImageWriter;
import com.google.zxing.common.BitMatrix;
import com.google.zxing.qrcode.QRCodeWriter;
import com.internhub.core.entity.Certificate;
import com.internhub.core.entity.OfferLetter;
import com.internhub.core.entity.User;
import com.itextpdf.io.image.ImageData;
import com.itextpdf.io.image.ImageDataFactory;
import com.itextpdf.kernel.colors.ColorConstants;
import com.itextpdf.kernel.pdf.PdfDocument;
import com.itextpdf.kernel.pdf.PdfWriter;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.element.Image;
import com.itextpdf.layout.element.Paragraph;
import com.itextpdf.layout.properties.TextAlignment;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.format.DateTimeFormatter;
import java.util.UUID;

@Service
public class PdfGenerationService {

    private final String STORAGE_DIR = "data/documents/";

    public PdfGenerationService() {
        new File(STORAGE_DIR).mkdirs();
    }

    private byte[] generateQRCode(String text) throws Exception {
        QRCodeWriter qrCodeWriter = new QRCodeWriter();
        BitMatrix bitMatrix = qrCodeWriter.encode(text, BarcodeFormat.QR_CODE, 200, 200);
        ByteArrayOutputStream pngOutputStream = new ByteArrayOutputStream();
        MatrixToImageWriter.writeToStream(bitMatrix, "PNG", pngOutputStream);
        return pngOutputStream.toByteArray();
    }

    public String generateOfferLetterPdf(OfferLetter ol, User student) {
        try {
            String fileName = "Offer_Letter_" + ol.getOfferLetterId() + ".pdf";
            String filePath = STORAGE_DIR + fileName;
            
            PdfWriter writer = new PdfWriter(filePath);
            PdfDocument pdf = new PdfDocument(writer);
            Document document = new Document(pdf);
            document.setMargins(0, 0, 0, 0);
            
            com.itextpdf.kernel.colors.Color slateColor = new com.itextpdf.kernel.colors.DeviceRgb(63, 66, 73);

            // Create page
            com.itextpdf.kernel.pdf.PdfPage page = pdf.addNewPage();
            float width = page.getPageSize().getWidth();
            float height = page.getPageSize().getHeight();
            
            // --- 1. Load Background Image ---
            String bgImagePath = "C:\\Users\\thiya\\Downloads\\Earn Intern Project\\offf.jpg";
            ImageData bgData = ImageDataFactory.create(bgImagePath);
            Image bgImage = new Image(bgData);
            bgImage.scaleAbsolute(width, height);
            bgImage.setFixedPosition(1, 0, 0);
            document.add(bgImage);

            // --- 2. Cover Placeholders (Optional) ---
           float marginX = 85;
float textWidth = 430;
float textY = 590;
            // --- 3. Body Text ---
            String name = student.getFirstName() + " " + (student.getLastName() != null ? student.getLastName() : "");
            String startDate = ol.getStartDate() != null ? ol.getStartDate().format(DateTimeFormatter.ofPattern("dd MMMM yyyy")) : "TBD";
            String endDate = ol.getEndDate() != null ? ol.getEndDate().format(DateTimeFormatter.ofPattern("dd MMMM yyyy")) : "TBD";

            // Place exactly in the middle of the page with equal left/right margins (95)
            // Top margin 345 places it perfectly in the vertical middle.
   

            Paragraph p1 = new Paragraph()
                .add("We are excited to welcome ")
                .add(new com.itextpdf.layout.element.Text(name).setBold().setFontSize(17))
                .add(" to ")
                .add(new com.itextpdf.layout.element.Text("DEVORBIT").setBold().setFontSize(17))
                .add(" as a ")
                .add(new com.itextpdf.layout.element.Text(ol.getDomain() != null ? ol.getDomain() : "Intern").setBold().setFontSize(17))
                .add(" Intern.")
                .setFontSize(16).setFontColor(slateColor)
                .setTextAlignment(TextAlignment.JUSTIFIED)
                .setMarginBottom(20);
            p1.setFixedPosition(
        1,
        marginX,
        textY,
        textWidth
);

document.add(p1);
            Paragraph p2 = new Paragraph()
                .add("Your internship will commence on ")
                .add(new com.itextpdf.layout.element.Text(startDate).setBold().setFontSize(16))
                .add(" and conclude on ")
                .add(new com.itextpdf.layout.element.Text(endDate).setBold().setFontSize(16))
                .add(".")
                .setFontSize(16).setFontColor(slateColor)
                .setTextAlignment(TextAlignment.LEFT)
                .setMarginBottom(20);
     p2.setFixedPosition(
        1,
        marginX,
        textY - 70,
        textWidth
);

document.add(p2);

            Paragraph p3 = new Paragraph("During this internship, you will gain practical experience by completing real-world tasks designed to enhance your technical and professional skills.")
                .setFontSize(16).setFontColor(slateColor)
                .setTextAlignment(TextAlignment.LEFT)
                .setMarginBottom(20);
            p3.setFixedPosition(
        1,
        marginX,
        textY - 150,
        textWidth
);

document.add(p3);

            Paragraph p4 = new Paragraph("We are confident that this internship will be a valuable step in your career journey.")
                .setFontSize(16).setFontColor(slateColor)
                .setTextAlignment(TextAlignment.LEFT)
                .setMarginBottom(5);
            p4.setFixedPosition(
        1,
        marginX,
        textY - 240,
        textWidth
);

document.add(p4);

            Paragraph p5 = new Paragraph("Congratulations and welcome aboard! We look forward to learning, growing, and achieving success together.")
                .setFontSize(16).setFontColor(slateColor)
                .setTextAlignment(TextAlignment.LEFT)
                .setMarginBottom(20);
            p5.setFixedPosition(
        1,
        marginX,
        textY - 320,
        textWidth
);

document.add(p5);

            // --- 4. Add QR Code ---
            String qrUrl = "http://localhost:5174/verify-offer/" + ol.getOfferLetterId();
            byte[] qrBytes = generateQRCode(qrUrl);
            ImageData imageData = ImageDataFactory.create(qrBytes);
            Image qrImage = new Image(imageData).setWidth(55).setHeight(55);
            // QR Position = width - 95, 35
           qrImage.setFixedPosition(width - 105, 28);
            document.add(qrImage);

            document.close();
            return "/api/v1/documents/download/" + fileName;
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }

    public String generateCertificatePdf(Certificate cert, User student) {
        try {
            String fileName = "Certificate_" + cert.getCertificateId() + ".pdf";
            String filePath = STORAGE_DIR + fileName;
            
            PdfWriter writer = new PdfWriter(filePath);
            PdfDocument pdf = new PdfDocument(writer);
            Document document = new Document(pdf); // Default is portrait, in real app set Landscape PageSize

            document.add(new Paragraph("CERTIFICATE").setFontColor(ColorConstants.RED).setBold().setFontSize(36).setTextAlignment(TextAlignment.CENTER));
            document.add(new Paragraph("Of Completion").setItalic().setFontSize(24).setTextAlignment(TextAlignment.CENTER).setMarginBottom(20));
            
            document.add(new Paragraph("This certificate is proudly presented to").setFontSize(14).setTextAlignment(TextAlignment.CENTER));
            document.add(new Paragraph(student.getFirstName() + " " + student.getLastName()).setBold().setFontSize(28).setTextAlignment(TextAlignment.CENTER).setMarginTop(10).setMarginBottom(10));
            
            document.add(new Paragraph(String.format("for successfully completing the DevOrbit Internship as a %s intern.", cert.getDomain().getName())).setFontSize(14).setTextAlignment(TextAlignment.CENTER));
            document.add(new Paragraph("This Certificate is awarded for dedication, hardwork, and commitment to excellence.").setItalic().setFontSize(12).setTextAlignment(TextAlignment.CENTER).setMarginBottom(40));
            
            document.add(new Paragraph("ISSUE DATE: " + cert.getIssueDate()).setFontSize(10).setTextAlignment(TextAlignment.CENTER));
            
            // Add QR Code
            String qrUrl = "http://localhost:5174/verify/" + cert.getCertificateId();
            byte[] qrBytes = generateQRCode(qrUrl);
            ImageData imageData = ImageDataFactory.create(qrBytes);
            Image qrImage = new Image(imageData).setWidth(100).setHeight(100).setTextAlignment(TextAlignment.CENTER);
            document.add(qrImage);
            
            document.close();
            return "/api/v1/documents/download/" + fileName;
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }
}
