package com.ordex.backend.common.repository;
import com.ordex.backend.cashier.interfaces.OrderSalesTotals;
import com.ordex.backend.common.entity.Order;
import com.ordex.backend.common.enums.OrderStatus;
import com.ordex.backend.common.enums.OrderType;
import com.ordex.backend.common.repository.projection.DailyOrderStatsProjection;
import jakarta.persistence.LockModeType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;
import java.util.Optional;
@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    List<Order> findBySessionId(Long sessionId);

    @Query("""
            select o from Order o
            where o.cashierAccount.user.id = :cashierId and o.status = :status
              and o.paidAt >= :start and o.paidAt < :end
            """)
    Page<Order> findPaidOrdersForPeriod(@Param("cashierId") long cashierId,
                                       @Param("status") OrderStatus status,
                                       @Param("start") LocalDateTime start,
                                       @Param("end") LocalDateTime end,
                                       Pageable pageable);

    @Query("""
            select o from Order o
            where o.cashierAccount.user.id = :cashierId and o.status = :status
              and o.paidAt >= :start and o.paidAt < :end
              and o.type = :type
            """)
    Page<Order> findPaidOrdersForPeriodAndType(@Param("cashierId") long cashierId,
                                              @Param("status") OrderStatus status,
                                              @Param("start") LocalDateTime start,
                                              @Param("end") LocalDateTime end,
                                              @Param("type") OrderType type,
                                              Pageable pageable);



    @Query("""
        select o from Order o
        left join fetch o.table
        where o.status in :statuses
        and o.session.endedAt is null
        order by o.createdAt asc , o.id asc
""")
    List<Order> findByStatus(@Param("statuses") List<OrderStatus> statuses);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("""
        select o from Order o 
        where o.id = :orderId
    """)
    Optional<Order> findByOrderIdForUpdate(@Param("orderId") long orderId);

    @Query("select o.session.id from Order o where o.id = :orderId")
    Optional<Long> findSessionIdByOrderId(@Param("orderId") long orderId);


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
            where o.cashierAccount.user.id = :cashierId and o.status = :status
              and o.paidAt >= :start and o.paidAt < :end
            group by o.type
            """)
    List<OrderSalesTotals> summarizePaidOrdersForPeriod(@Param("cashierId") long cashierId,
                                                        @Param("status") OrderStatus status,
                                                        @Param("start") LocalDateTime start,
                                                        @Param("end") LocalDateTime end);

    @Query("""
            select coalesce(sum(o.paidAmount), 0) as totalSales, count(o) as orderCount
            from Order o
            where o.status = :status
              and o.paidAt >= :start and o.paidAt < :end
            """)
    DailyOrderStatsProjection summarizeDailyPaidOrders(@Param("status") OrderStatus status,
                                                       @Param("start") LocalDateTime start,
                                                       @Param("end") LocalDateTime end);

    @Query("""
            select count(o)
            from Order o
            where o.status in :statuses
              and o.session.endedAt is null
            """)
    long countActiveOrders(@Param("statuses") Collection<OrderStatus> statuses);

}


