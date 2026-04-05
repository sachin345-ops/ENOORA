package com.kalanamak.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class OrderDTO {
    private Long id;
    private Long userId;
    private String guestEmail;
    private String guestPhone;
    private BigDecimal totalAmount;
    private String status;
    private String paymentMethod;
    private String paymentId;
    private String trackingNumber;
    private String courierPartner;
    private LocalDate estimatedDeliveryDate;
    private AddressDTO shippingAddress;
    private List<OrderItemDTO> items;
    private LocalDateTime createdAt;
}
