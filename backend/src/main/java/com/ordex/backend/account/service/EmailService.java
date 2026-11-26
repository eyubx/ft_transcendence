package com.ordex.backend.account.service;

import jakarta.mail.internet.MimeMessage;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.web.util.HtmlUtils;

@Slf4j
@Service
public class EmailService {
    private final JavaMailSender mailSender;

    @Value("${app.frontend-url}")
    private String frontendUrl;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    @Async
    public void sendOnboardingLink(String to, String name, String token) {
        try {
            String onboardingLink = frontendUrl + "/accounts/onboarding?token=" + token;
            String textBody = """
                    Hello %s,
                    Your Ordex account is ready. Set your password and PIN here:
                    %s
                    This link expires in 48 hours.
                    """.formatted(name, onboardingLink);
            String htmlBody = """
                    <div style="font-family:Arial,sans-serif;max-width:480px;margin:auto">
                      <h2>Welcome to Ordex team</h2>
                      <p>Hello %s,</p>
                      <p>Your account is ready. Click the button to set your password and PIN.</p>
                      <p>
                        <a href="%s"
                           style="background:#e85d04;color:#fff;padding:12px 20px;border-radius:6px;text-decoration:none;display:inline-block">
                          Complete my account
                        </a>
                      </p>
                      <p style="color:#666;font-size:13px">This link expires in 48 hours.</p>
                    </div>
                    """.formatted(HtmlUtils.htmlEscape(name), onboardingLink);
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
            helper.setFrom("no-reply@ordex.local", "Ordex Team");
            helper.setTo(to);
            String subjectName = name.replace("\r", "").replace("\n", "");
            helper.setSubject("Welcome to the Team, [" + subjectName + "]! Complete your account setup");
            helper.setText(textBody, htmlBody);
            mailSender.send(message);
        } catch (Exception ex) {
            log.error("Failed to send onboarding message to {}", to, ex);
        }
    }
}
