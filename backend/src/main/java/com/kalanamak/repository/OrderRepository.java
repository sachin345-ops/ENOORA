package com.kalanamak.repository;

import com.kalanamak.domain.Order;
import com.kalanamak.domain.User; // Import the User entity
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUser(User user);

    List<Order> findAllByUserOrderByCreatedAtDesc(User user);

    List<Order> findAllByOrderByCreatedAtDesc();

    List<Order> findByStatus(Order.OrderStatus status);
}
