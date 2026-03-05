package com.kalanamak.service;

import com.kalanamak.domain.Order;
import com.kalanamak.domain.User;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@Slf4j
public class EmailService {

    public void sendOrderConfirmation(Order order) {
        String recipient = order.getUser() != null ? order.getUser().getEmail() : order.getGuestEmail();

        log.info("--- DUMMY EMAIL LOG ---");
        log.info("To: {}", recipient);
        log.info("Subject: Harvest Confirmation - Order #ENR-{}", order.getId());
        log.info("Body: Dear Customer, your order for ₹{} has been received. Status: {}",
                order.getTotalAmount(), order.getStatus());
        log.info("--- END DUMMY EMAIL ---");
    }

    public void sendPasswordReset(User user, String token) {
        log.info("--- DUMMY EMAIL LOG ---");
        log.info("To: {}", user.getEmail());
        log.info("Subject: Reset Your Heritage Password");
        log.info("Body: Use this token to reset your password: {}", token);
        log.info("--- END DUMMY EMAIL ---");
    }
}
