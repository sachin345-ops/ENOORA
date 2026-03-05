package com.kalanamak.service;

import com.kalanamak.domain.User;
import com.kalanamak.dto.UserDTO;
import com.kalanamak.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository repository;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;

    public UserDTO getCurrentUserProfile() {
        String email = ((UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal())
                .getUsername();
        User user = repository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        return mapToDTO(user);
    }

    public void forgotPassword(String email) {
        User user = repository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));

        String resetToken = UUID.randomUUID().toString();
        user.setResetPasswordToken(resetToken);
        user.setResetPasswordTokenExpiry(LocalDateTime.now().plusHours(1));
        repository.save(user);

        // Send (mock) email
        emailService.sendPasswordReset(user, resetToken);

        // Also keep console log for convenience
        System.out.println("DEBUG: Reset Link -> http://localhost:5173/reset-password?token=" + resetToken);
    }

    public void resetPassword(String token, String newPassword) {
        User user = repository.findByResetPasswordToken(token)
                .orElseThrow(() -> new RuntimeException("Invalid or expired reset token"));

        if (user.getResetPasswordTokenExpiry().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("Reset token has expired");
        }

        user.setPassword(passwordEncoder.encode(newPassword));
        user.setResetPasswordToken(null);
        user.setResetPasswordTokenExpiry(null);
        repository.save(user);
    }

    private UserDTO mapToDTO(User user) {
        return UserDTO.builder()
                .id(user.getId())
                .email(user.getEmail())
                .fullName(user.getFullName())
                .role(user.getRole().name())
                .phone(user.getPhone())
                .points(user.getPoints())
                .membershipStatus(user.getMembershipStatus().name())
                .isMember(user.getIsMember())
                .build();
    }
}
