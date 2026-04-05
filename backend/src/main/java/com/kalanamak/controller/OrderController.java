package com.kalanamak.controller;

import com.kalanamak.dto.OrderDTO;
import com.kalanamak.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.kalanamak.domain.User;
import com.kalanamak.repository.UserRepository;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService service;
    private final UserRepository userRepository;

    @PostMapping
    public ResponseEntity<OrderDTO> createOrder(@RequestBody OrderDTO dto) {
        return ResponseEntity.ok(service.createOrder(dto));
    }

    @GetMapping("/{id}")
    public ResponseEntity<OrderDTO> getOrder(@PathVariable Long id) {
        return ResponseEntity.ok(service.getOrder(id));
    }

    @GetMapping("/my-orders")
    public ResponseEntity<List<OrderDTO>> getMyOrders() {
        String email = ((UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal())
                .getUsername();
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        return ResponseEntity.ok(service.getMyOrders(user));
    }

    @GetMapping("/track")
    public ResponseEntity<OrderDTO> trackOrder(@RequestParam("id") Long id, @RequestParam("email") String email) {
        return ResponseEntity.ok(service.trackOrder(id, email));
    }

    @PatchMapping("/{id}/tracking")
    public ResponseEntity<OrderDTO> updateTracking(
            @PathVariable("id") Long id,
            @RequestParam("trackingNumber") String trackingNumber,
            @RequestParam("courierPartner") String courierPartner,
            @RequestParam("estimatedDeliveryDate") String estimatedDeliveryDate) {
        java.time.LocalDate edd = java.time.LocalDate.parse(estimatedDeliveryDate);
        return ResponseEntity.ok(service.updateTrackingInfo(id, trackingNumber, courierPartner, edd));
    }
}
