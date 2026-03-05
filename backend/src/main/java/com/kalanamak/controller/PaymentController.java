package com.kalanamak.controller;

import com.kalanamak.dto.OrderDTO;
import com.kalanamak.service.OrderService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
@Slf4j
public class PaymentController {

    private final OrderService orderService;

    @PostMapping("/create-order")
    public ResponseEntity<Map<String, Object>> createRazorpayOrder(@RequestBody Map<String, Object> data) {
        log.info("Creating mock Razorpay order for amount: {}", data.get("amount"));

        // Mock response that frontend expects from Razorpay
        return ResponseEntity.ok(Map.of(
                "id", "order_mock_" + System.currentTimeMillis(),
                "amount", data.get("amount"),
                "currency", "INR",
                "receipt", "receipt_" + System.currentTimeMillis()));
    }

    @PostMapping("/verify")
    public ResponseEntity<OrderDTO> verifyPayment(@RequestBody Map<String, String> data) {
        log.info("Verifying mock payment signature for order: {}", data.get("orderId"));

        // In reality, we'd verify the signature here. For mock, we assume it's valid.
        Long orderId = Long.parseLong(data.get("orderId"));
        OrderDTO updatedOrder = orderService.updateOrderStatus(orderId, "PAID");

        return ResponseEntity.ok(updatedOrder);
    }
}
