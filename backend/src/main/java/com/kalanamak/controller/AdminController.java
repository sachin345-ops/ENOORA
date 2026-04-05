package com.kalanamak.controller;

import com.kalanamak.dto.AnalyticsDTO;
import com.kalanamak.dto.OrderDTO;
import com.kalanamak.dto.ProductDTO;
import com.kalanamak.dto.UserDTO;
import com.kalanamak.repository.OrderRepository;
import com.kalanamak.repository.UserRepository;
import com.kalanamak.service.OrderService;
import com.kalanamak.service.ProductService;
import com.kalanamak.domain.Order;
import com.kalanamak.domain.OrderItem;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;
import java.math.BigDecimal;

@RestController
@RequestMapping("/api/admin")
@AllArgsConstructor
public class AdminController {

    private final ProductService productService;
    private final OrderService orderService;
    private final UserRepository userRepository;
    private final OrderRepository orderRepository;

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
    public ResponseEntity<List<UserDTO>> getAllUsers() {
        List<UserDTO> users = userRepository.findAll().stream()
                .map(user -> UserDTO.builder()
                        .id(user.getId())
                        .email(user.getEmail())
                        .fullName(user.getFullName())
                        .role(user.getRole().name())
                        .phone(user.getPhone())
                        .points(user.getPoints())
                        .membershipStatus(user.getMembershipStatus().name())
                        .isMember(user.getIsMember())
                        .build())
                .collect(Collectors.toList());
        return ResponseEntity.ok(users);
    }

    @GetMapping("/analytics")
    public ResponseEntity<AnalyticsDTO> getAnalytics() {

        long totalUsers = userRepository.count();
        List<Order> orders = orderRepository.findAll();

        long totalOrders = orders.size();
        BigDecimal totalRevenue = orders.stream()
                .filter(o -> Order.OrderStatus.PAID.equals(o.getStatus()) ||
                        Order.OrderStatus.SHIPPED.equals(o.getStatus()) ||
                        Order.OrderStatus.DELIVERED.equals(o.getStatus()))
                .map(Order::getTotalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        long totalProductsSold = orders.stream()
                .filter(o -> Order.OrderStatus.PAID.equals(o.getStatus()) ||
                        Order.OrderStatus.SHIPPED.equals(o.getStatus()) ||
                        Order.OrderStatus.DELIVERED.equals(o.getStatus()))
                .flatMap(o -> o.getItems().stream())
                .mapToInt(OrderItem::getQuantity)
                .sum();

        return ResponseEntity.ok(AnalyticsDTO.builder()
                .totalUsers(totalUsers)
                .totalOrders(totalOrders)
                .totalRevenue(totalRevenue)
                .totalProductsSold(totalProductsSold)
                .build());
    }
}
