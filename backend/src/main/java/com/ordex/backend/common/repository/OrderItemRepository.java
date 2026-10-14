package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.OrderItem;
import com.ordex.backend.common.enums.OrderStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
    List<OrderItem> findByOrderId(Long orderId);
    @Query("""
            select distinct item from OrderItem item
            left join fetch item.supplements
             where item.order.id in :orderIds""")
    List<OrderItem> findWithSupplementsByOrderIds(@Param("orderIds") List<Long> orderIds);

    @Query("""
        select distinct item from OrderItem item
        join fetch item.product
        left join fetch item.supplements orderedSupplement
        left join fetch orderedSupplement.supplementProduct sp
        left join fetch sp.supplement
        where item.order.id in :orderIds
        """)
    List<OrderItem> findLiveOrderItemsByOrderIds(
            @Param("orderIds") List<Long> orderIds
    );
}

