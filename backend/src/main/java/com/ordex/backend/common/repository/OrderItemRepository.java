package com.ordex.backend.common.repository;

import com.ordex.backend.cashier.interfaces.OrderAmount;
import com.ordex.backend.common.entity.Order;
import com.ordex.backend.common.entity.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
    List<OrderItem> findByOrderId(Long orderId);

    @Query("""
            select item from OrderItem item
            join fetch item.product
            where item.order.session.id = :sessionId
              and item.order.session.endedAt is null
              and item.order.session.waiterStaffAccount.user.id = :waiterId
            order by item.id
            """)
    List<OrderItem> findForOpenMenuSession(@Param("sessionId") long sessionId,
                                          @Param("waiterId") long waiterId);

    @Query("""
            select distinct item from OrderItem item
            join fetch item.product
            left join fetch item.supplements orderedSupplement
            left join fetch orderedSupplement.supplementProduct supplementProduct
            left join fetch supplementProduct.supplement
            where item.order.id in :orderIds
            order by item.order.id, item.id
            """)
    List<OrderItem> findWithSupplementsByOrderIds(@Param("orderIds") List<Long> orderIds);

    @Query("""
        select item.order.id as orderId, sum(item.price * item.quantity) as amount 
               from OrderItem item
               where item.order.id in :orderIds group by orderId
       """)
    List<OrderAmount> sumOrderItem(@Param("orderIds") List<Long> orderIds);

    @Query(""" 
             select supp.orderItem.order.id as orderId, sum(supp.price * supp.orderItem.quantity) as amount
             from OrderItemSupplement supp
             where  supp.orderItem.order.id in :orderIds
             group by  supp.orderItem.order.id
        """)
    List<OrderAmount> sumSupplementItem(@Param("orderIds") List<Long> orderIds);
    
    List<Long> order(Order order);
}
