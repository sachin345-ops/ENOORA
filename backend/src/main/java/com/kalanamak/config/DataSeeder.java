package com.kalanamak.config;

import com.kalanamak.domain.*;
import com.kalanamak.repository.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;

@Configuration
@RequiredArgsConstructor
public class DataSeeder {

    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final OrderRepository orderRepository;
    private final PasswordEncoder passwordEncoder;

    @Bean
    public CommandLineRunner seedData() {
        return args -> {
            if (productRepository.count() == 0) {
                Product p1 = new Product();
                p1.setName("Kala Namak Rice (Premium)");
                p1.setDescription(
                        "The Buddha Rice - Aromatic, nutrient-rich, and GI tagged from Siddharthnagar. Known for its distinct aroma and soft texture.");
                p1.setPrice(new BigDecimal("199.00"));
                p1.setStock(100);
                p1.setSku("KNR-001");
                p1.setPackSize("1kg");
                p1.setOrigin("Siddharthnagar, UP");
                p1.setNutritionInfo("{\"calories\": 350, \"protein\": \"8g\", \"fat\": \"0.5g\"}");
                p1.setIsActive(true);
                p1.setImageUrl("/images/product-both-green.jpeg");
                productRepository.save(p1);

                Product p2 = new Product();
                p2.setName("Kala Namak Rice (Family Pack)");
                p2.setDescription("Perfect for daily consumption. Authentic aroma and taste for the whole family.");
                p2.setPrice(new BigDecimal("899.00"));
                p2.setDiscountPrice(new BigDecimal("850.00"));
                p2.setStock(50);
                p2.setSku("KNR-005");
                p2.setPackSize("5kg");
                p2.setOrigin("Siddharthnagar, UP");
                p2.setNutritionInfo("{\"calories\": 350, \"protein\": \"8g\", \"fat\": \"0.5g\"}");
                p2.setIsActive(true);
                p2.setImageUrl("/images/product-both-maroon.jpeg");
                productRepository.save(p2);

                Product p3 = new Product();
                p3.setName("Kala Namak Rice (Value Pack)");
                p3.setDescription("Bulk pack for rice lovers. Best value for money for this heritage grain.");
                p3.setPrice(new BigDecimal("1699.00"));
                p3.setDiscountPrice(new BigDecimal("1599.00"));
                p3.setStock(20);
                p3.setSku("KNR-010");
                p3.setPackSize("10kg");
                p3.setOrigin("Siddharthnagar, UP");
                p3.setNutritionInfo("{\"calories\": 350, \"protein\": \"8g\", \"fat\": \"0.5g\"}");
                p3.setIsActive(true);
                p3.setImageUrl("/images/product-front-maroon.jpeg");
                productRepository.save(p3);
            }

            if (userRepository.findByEmail("admin@kalanamak.com").isEmpty()) {
                User admin = new User();
                admin.setEmail("admin@kalanamak.com");
                admin.setPassword(passwordEncoder.encode("admin123"));
                admin.setFullName("Admin User");
                admin.setRole(User.Role.ADMIN);
                admin.setPhone("9999999999");
                admin.setMembershipStatus(User.MembershipStatus.HERITAGE);
                admin.setIsMember(true);
                admin.setPoints(1500L);
                userRepository.save(admin);
            }

            if (userRepository.findByEmail("vignesh@enoora.com").isEmpty()) {
                User admin2 = new User();
                admin2.setEmail("vignesh@enoora.com");
                admin2.setPassword(passwordEncoder.encode("admin@123"));
                admin2.setFullName("Vignesh Admin");
                admin2.setRole(User.Role.ADMIN);
                admin2.setPhone("9876543210");
                admin2.setMembershipStatus(User.MembershipStatus.GOLD);
                admin2.setIsMember(true);
                admin2.setPoints(5000L);
                userRepository.save(admin2);
            }

            if (orderRepository.count() == 0) {
                User admin = userRepository.findByEmail("admin@kalanamak.com").orElse(null);
                Product p1 = productRepository.findAll().get(0);

                Order o1 = new Order();
                o1.setUser(admin);
                o1.setTotalAmount(p1.getPrice());
                o1.setStatus(Order.OrderStatus.SHIPPED);
                o1.setPaymentMethod(Order.PaymentMethod.RAZORPAY);
                o1.setPaymentStatus("PAID");
                o1.setTrackingNumber("ENO-TRACK-12345");
                o1.setCourierPartner("Delhivery");
                o1.setEstimatedDeliveryDate(LocalDate.now().plusDays(3));
                
                Address addr = Address.builder()
                    .fullName("Admin User")
                    .street("123 Heritage Lane")
                    .city("Siddharthnagar")
                    .state("Uttar Pradesh")
                    .zipCode("272201")
                    .phone("9999999999")
                    .type(Address.AddressType.SHIPPING)
                    .build();
                o1.setShippingAddress(addr);

                OrderItem item = OrderItem.builder()
                    .order(o1)
                    .product(p1)
                    .quantity(1)
                    .price(p1.getPrice())
                    .build();
                o1.setItems(java.util.List.of(item));

                orderRepository.save(o1);
            }
        };
    }
}
