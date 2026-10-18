package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.Order;
import com.ordex.backend.common.enums.OrderStatus;

import jakarta.persistence.LockModeType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    List<Order> findBySessionId(Long sessionId);


    Page<Order> findByCashierShift_IdAndStatus(
            long shiftId,
            OrderStatus status,
            Pageable pageable);
    
    @Query("""
        select o from Order o
        left join fetch o.table
        where o.status in :statuses
        and o.cashierShift is null 
        order by o.createdAt asc , o.id asc
""")
    List<Order> findByStatus(@Param("statuses") List<OrderStatus> statuses);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("""
        select o from Order o 
        where o.id in :orderId
    """)
    Optional<Order> findByOrderIdForUpdate(@Param("orderId") long orderId);

}

