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
import com.ordex.backend.cashier.interfaces.ShiftOrderTotals;
@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    List<Order> findBySessionId(Long sessionId);
    Page<Order> findByCashierShift_IdAndStatus(
            long shiftId,
            OrderStatus status,
            Pageable pageable
    );



    @Query("""
        select o from Order o
        left join fetch o.table
        where o.cashierShift is null 
        and o.status in :statuses
        order by o.createdAt asc , o.id asc
""")
    List<Order> findByStatus(@Param("statuses") List<OrderStatus> statuses);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("""
        select o from Order o 
        where o.id = :orderId
    """)
    Optional<Order> findByOrderIdForUpdate(@Param("orderId") long orderId);


    @Query("""
        select o.id 
        from Order o
        where o.session.id = :sessionId 
        and o.status not in :statuses
    """)
    List<Long> findAllIdsBySessionId(@Param("sessionId") Long sessionId , @Param("statuses") List<OrderStatus> statuses);

    long countBySession_IdAndSession_EndedAtIsNullAndStatusNotIn(long id , List<OrderStatus> statuses);

    @Query("""
            select o.type as type, count(o) as orderCount,
                   coalesce(sum(o.paidAmount), 0) as paidTotal
            from Order o
            where o.cashierShift.id = :shiftId and o.status = :status
            group by o.type
            """)
    List<ShiftOrderTotals> summarizeShiftOrders(@Param("shiftId") long shiftId, @Param("status") OrderStatus status);

}


