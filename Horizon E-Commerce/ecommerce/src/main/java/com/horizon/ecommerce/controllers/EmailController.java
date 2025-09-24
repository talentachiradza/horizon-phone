package com.horizon.ecommerce.controllers;
import com.horizon.ecommerce.Services.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.horizon.ecommerce.DTO.ContactFormDTO;

@RestController
@RequestMapping("/api/v1/contact")
public class EmailController {

    private final EmailService emailService;

    private final String ADMIN_EMAIL = "ict@dzikwatrust.org";
    @Autowired
    public EmailController(EmailService emailService) {
        this.emailService = emailService;
    }

    @PostMapping
    public ResponseEntity<String> sendContactMessage(@RequestBody ContactFormDTO contactForm) {
        try {
            String subject = contactForm.getSubject();
            String body = String.format(
                "Name: %s \nEmail: %s\n\nMessage:\n%s \nPhone: %s",
                contactForm.getName(),
                contactForm.getEmail(),
                contactForm.getMessage(),
                contactForm.getPhone()
            );
            

            emailService.sendSimpleEmail(ADMIN_EMAIL, subject, body);
            
            return ResponseEntity.ok("Message sent successfully!");
        } catch (Exception e) {
            System.err.println("Error sending email: " + e.getMessage());
            return ResponseEntity.status(500).body("Failed to send message.");
        }
    }
}
