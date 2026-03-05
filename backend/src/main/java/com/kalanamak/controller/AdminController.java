package com.kalanamak.controller;

import com.kalanamak.dto.OrderDTO;
import com.kalanamak.dto.ProductDTO;
import com.kalanamak.service.OrderService;
import com.kalanamak.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final ProductService productService;
    private final OrderService orderService;

    @GetMapping("/products")
    public ResponseEntity<List<ProductDTO>> getAllProducts() {
        return ResponseEntity.ok(productService.getAllProducts());
    }

    @PatchMapping("/products/{id}/stock")
    public ResponseEntity<ProductDTO> updateStock(@PathVariable Long id, @RequestParam Integer stock) {
        return ResponseEntity.ok(productService.updateStock(id, stock));
    }

    @GetMapping("/orders")
    public ResponseEntity<List<OrderDTO>> getAllOrders() {
        return ResponseEntity.ok(orderService.getAllOrders());
    }

    @PatchMapping("/orders/{id}/status")
    public ResponseEntity<OrderDTO> updateOrderStatus(@PathVariable Long id, @RequestParam String status) {
        return ResponseEntity.ok(orderService.updateOrderStatus(id, status));
    }

    @GetMapping("/users")
    public ResponseEntity<List<com.kalanamak.dto.UserDTO>> getAllUsers(
            @Autowired com.kalanamak.repository.UserRepository userRepository) {
        List<com.kalanamak.dto.UserDTO> users = userRepository.findAll().stream()
                .map(user -> com.kalanamak.dto.UserDTO.builder()
                        .id(user.getId())
                        .email(user.getEmail())
                        .fullName(user.getFullName())
                        .role(user.getRole().name())
                        .phone(user.getPhone())
                        .points(user.getPoints())
                        .membershipStatus(user.getMembershipStatus().name())
                        .isMember(user.getIsMember())
                        .build())
                .collect(java.util.stream.Collectors.toList());
        return ResponseEntity.ok(users);
    }

    @GetMapping("/analytics")
    public ResponseEntity<com.kalanamak.dto.AnalyticsDTO> getAnalytics(
            @Autowired com.kalanamak.repository.UserRepository userRepository,
            @Autowired com.kalanamak.repository.OrderRepository orderRepository) {

        long totalUsers = userRepository.count();
        List<com.kalanamak.domain.Order> orders = orderRepository.findAll();

        long totalOrders = orders.size();
        java.math.BigDecimal totalRevenue = orders.stream()
                .filter(o -> com.kalanamak.domain.Order.OrderStatus.PAID.equals(o.getStatus()) ||
                        com.kalanamak.domain.Order.OrderStatus.SHIPPED.equals(o.getStatus()) ||
                        com.kalanamak.domain.Order.OrderStatus.DELIVERED.equals(o.getStatus()))
                .map(com.kalanamak.domain.Order::getTotalAmount)
                .reduce(java.math.BigDecimal.ZERO, java.math.BigDecimal::add);

        long totalProductsSold = orders.stream()
                .filter(o -> com.kalanamak.domain.Order.OrderStatus.PAID.equals(o.getStatus()) ||
                        com.kalanamak.domain.Order.OrderStatus.SHIPPED.equals(o.getStatus()) ||
                        com.kalanamak.domain.Order.OrderStatus.DELIVERED.equals(o.getStatus()))
                .flatMap(o -> o.getItems().stream())
                .mapToInt(com.kalanamak.domain.OrderItem::getQuantity)
                .sum();

        return ResponseEntity.ok(com.kalanamak.dto.AnalyticsDTO.builder()
                .totalUsers(totalUsers)
                .totalOrders(totalOrders)
                .totalRevenue(totalRevenue)
                .totalProductsSold(totalProductsSold)
                .build());
    }
}
