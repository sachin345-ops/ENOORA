package com.kalanamak.service;

import com.kalanamak.config.ApplicationConfig;
import com.kalanamak.domain.User;
import com.kalanamak.dto.AuthenticationRequest;
import com.kalanamak.dto.AuthenticationResponse;
import com.kalanamak.dto.RegisterRequest;
import com.kalanamak.repository.UserRepository;
import com.kalanamak.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {
        private final UserRepository repository;
        private final PasswordEncoder passwordEncoder;
        private final JwtService jwtService;
        private final AuthenticationManager authenticationManager;

        public AuthenticationResponse register(RegisterRequest request) {
                if (repository.existsByEmail(request.getEmail())) {
                        throw new RuntimeException("Email already exists");
                }
                var user = User.builder()
                                .fullName(request.getFullName())
                                .email(request.getEmail())
                                .password(passwordEncoder.encode(request.getPassword()))
                                .role(User.Role.CUSTOMER)
                                .phone(request.getPhone())
                                .build();
                repository.save(user);
                var jwtToken = jwtService.generateToken(new org.springframework.security.core.userdetails.User(
                                user.getEmail(),
                                user.getPassword(),
                                java.util.List.of(
                                                new org.springframework.security.core.authority.SimpleGrantedAuthority(
                                                                "ROLE_" + user.getRole().name()))));
                return AuthenticationResponse.builder()
                                .id(user.getId())
                                .token(jwtToken)
                                .role(user.getRole().name())
                                .fullName(user.getFullName())
                                .email(user.getEmail())
                                .build();
        }

        public AuthenticationResponse authenticate(AuthenticationRequest request) {
                authenticationManager.authenticate(
                                new UsernamePasswordAuthenticationToken(
                                                request.getEmail(),
                                                request.getPassword()));
                var user = repository.findByEmail(request.getEmail())
                                .orElseThrow();
                var jwtToken = jwtService.generateToken(new org.springframework.security.core.userdetails.User(
                                user.getEmail(),
                                user.getPassword(),
                                java.util.List.of(
                                                new org.springframework.security.core.authority.SimpleGrantedAuthority(
                                                                "ROLE_" + user.getRole().name()))));
                return AuthenticationResponse.builder()
                                .id(user.getId())
                                .token(jwtToken)
                                .role(user.getRole().name())
                                .fullName(user.getFullName())
                                .email(user.getEmail())
                                .build();
        }
}
