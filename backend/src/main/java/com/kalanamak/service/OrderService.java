package com.kalanamak.service;

import com.kalanamak.domain.*;
import com.kalanamak.dto.*;
import com.kalanamak.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final EmailService emailService;

    @Transactional
    public OrderDTO createOrder(OrderDTO dto) {
        Order order = new Order();

        // Handle guest vs user
        if (dto.getUserId() != null) {
            User user = userRepository.findById(dto.getUserId()).orElse(null);
            order.setUser(user);
        } else {
            order.setGuestEmail(dto.getGuestEmail());
            order.setGuestPhone(dto.getGuestPhone());
        }

        // Set Address
        Address address = Address.builder()
                .fullName(dto.getShippingAddress().getFullName())
                .street(dto.getShippingAddress().getStreet())
                .city(dto.getShippingAddress().getCity())
                .state(dto.getShippingAddress().getState())
                .zipCode(dto.getShippingAddress().getZipCode())
                .phone(dto.getShippingAddress().getPhone())
                .type(Address.AddressType.SHIPPING)
                .build();
        order.setShippingAddress(address);

        // Set Payment
        order.setPaymentMethod(Order.PaymentMethod.valueOf(dto.getPaymentMethod()));
        order.setStatus(Order.OrderStatus.PENDING);

        // Set Items & Calculate Total
        BigDecimal total = BigDecimal.ZERO;
        var items = new java.util.ArrayList<OrderItem>();

        for (OrderItemDTO itemDto : dto.getItems()) {
            Product product = productRepository.findById(itemDto.getProductId())
                    .orElseThrow(() -> new RuntimeException("Product not found"));

            if (product.getStock() < itemDto.getQuantity()) {
                throw new RuntimeException("Insufficient stock for " + product.getName());
            }

            // Update stock
            product.setStock(product.getStock() - itemDto.getQuantity());
            productRepository.save(product);

            OrderItem item = OrderItem.builder()
                    .order(order)
                    .product(product)
                    .quantity(itemDto.getQuantity())
                    .price(product.getPrice()) // Use current price
                    .build();
            items.add(item);
            total = total.add(product.getPrice().multiply(new BigDecimal(itemDto.getQuantity())));
        }

        order.setItems(items);
        order.setTotalAmount(total);

        // Calculate Points and Update User Tier
        if (order.getUser() != null) {
            User user = order.getUser();
            long pointsToGrant = total.divide(new BigDecimal(10), 0, java.math.RoundingMode.HALF_UP).longValue();
            user.setPoints(user.getPoints() + pointsToGrant);

            // Auto-member status on first purchase if not already
            if (!user.getIsMember()) {
                user.setIsMember(true);
            }

            updateUserTier(user);
            userRepository.save(user);
        }

        Order savedOrder = orderRepository.save(order);

        // Send email for COD or initial creation
        emailService.sendOrderConfirmation(savedOrder);

        return mapToDTO(savedOrder);
    }

    private void updateUserTier(User user) {
        long currentPoints = user.getPoints();
        User.MembershipStatus newStatus = User.MembershipStatus.BASIC;

        if (currentPoints >= 5000) {
            newStatus = User.MembershipStatus.GOLD;
        } else if (currentPoints >= 2500) {
            newStatus = User.MembershipStatus.SILVER;
        } else if (currentPoints >= 1000) {
            newStatus = User.MembershipStatus.BRONZE;
        } else if (currentPoints > 0) {
            newStatus = User.MembershipStatus.HERITAGE; // Entry level member
        }

        user.setMembershipStatus(newStatus);
    }

    public OrderDTO getOrder(Long id) {
        return orderRepository.findById(id).map(this::mapToDTO).orElseThrow();
    }

    public java.util.List<OrderDTO> getMyOrders(User user) {
        return orderRepository.findAllByUserOrderByCreatedAtDesc(user)
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    // Admin methods
    public java.util.List<OrderDTO> getAllOrders() {
        return orderRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public OrderDTO updateOrderStatus(Long orderId, String status) {
        Order order = orderRepository.findById(orderId).orElseThrow();
        Order.OrderStatus newStatus = Order.OrderStatus.valueOf(status.toUpperCase());
        order.setStatus(newStatus);
        Order savedOrder = orderRepository.save(order);

        // Send notification if status changed to PAID or SHIPPED
        if (newStatus == Order.OrderStatus.PAID || newStatus == Order.OrderStatus.SHIPPED) {
            emailService.sendOrderConfirmation(savedOrder);
        }

        return mapToDTO(savedOrder);
    }

    public OrderDTO updateTrackingInfo(Long orderId, String trackingNumber, String courierPartner, java.time.LocalDate estimatedDeliveryDate) {
        Order order = orderRepository.findById(orderId).orElseThrow();
        order.setTrackingNumber(trackingNumber);
        order.setCourierPartner(courierPartner);
        order.setEstimatedDeliveryDate(estimatedDeliveryDate);
        Order savedOrder = orderRepository.save(order);
        return mapToDTO(savedOrder);
    }

    public OrderDTO trackOrder(Long id, String email) {
        Order order = orderRepository.findById(id).orElseThrow(() -> new RuntimeException("Order not found"));
        
        String associatedEmail = order.getUser() != null ? order.getUser().getEmail() : order.getGuestEmail();
        
        if (!associatedEmail.equalsIgnoreCase(email)) {
            throw new RuntimeException("Email does not match this order");
        }
        
        return mapToDTO(order);
    }

    private OrderDTO mapToDTO(Order order) {
        return OrderDTO.builder()
                .id(order.getId())
                .userId(order.getUser() != null ? order.getUser().getId() : null)
                .guestEmail(order.getGuestEmail())
                .guestPhone(order.getGuestPhone())
                .totalAmount(order.getTotalAmount())
                .status(order.getStatus().name())
                .paymentMethod(order.getPaymentMethod() != null ? order.getPaymentMethod().name() : null)
                .paymentId(order.getPaymentId())
                .trackingNumber(order.getTrackingNumber())
                .courierPartner(order.getCourierPartner())
                .estimatedDeliveryDate(order.getEstimatedDeliveryDate())
                .createdAt(order.getCreatedAt())
                .shippingAddress(order.getShippingAddress() != null ? AddressDTO.builder()
                        .fullName(order.getShippingAddress().getFullName())
                        .street(order.getShippingAddress().getStreet())
                        .city(order.getShippingAddress().getCity())
                        .state(order.getShippingAddress().getState())
                        .zipCode(order.getShippingAddress().getZipCode())
                        .phone(order.getShippingAddress().getPhone())
                        .build() : null)
                .items(order.getItems().stream().map(this::mapItemToDTO).collect(Collectors.toList()))
                .build();
    }

    private OrderItemDTO mapItemToDTO(OrderItem item) {
        return OrderItemDTO.builder()
                .productId(item.getProduct().getId())
                .productName(item.getProduct().getName())
                .quantity(item.getQuantity())
                .price(item.getPrice())
                .build();
    }
}
