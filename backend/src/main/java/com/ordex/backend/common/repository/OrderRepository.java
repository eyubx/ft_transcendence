package com.ordex.backend.common.repository;

import com.ordex.backend.common.enums.OrderStatus;
import com.ordex.backend.common.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findBySessionId(Long sessionId);
}
