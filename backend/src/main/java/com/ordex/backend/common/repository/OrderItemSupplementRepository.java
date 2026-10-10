package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.OrderItemSupplement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;


@Repository
public interface OrderItemSupplementRepository extends JpaRepository<OrderItemSupplement, Long> {
}
