package com.ordex.backend.cashier.service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import com.ordex.backend.common.entity.Category;
import com.ordex.backend.common.entity.Order;
import com.ordex.backend.common.entity.OrderItem;
import com.ordex.backend.common.entity.Product;
import com.ordex.backend.common.entity.Session;
import com.ordex.backend.common.entity.StaffAccount;
import com.ordex.backend.common.entity.User;
import com.ordex.backend.common.enums.OrderStatus;
import com.ordex.backend.common.enums.OrderType;
import com.ordex.backend.common.enums.UserRole;
import com.ordex.backend.common.repository.OrderRepository;

import jakarta.persistence.EntityManager;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
@Transactional
class TakeawayPaymentIntegrationTest {

    private static final List<OrderStatus> TERMINAL_STATUSES =
            List.of(OrderStatus.PAID, OrderStatus.FAILED, OrderStatus.UNKNOWN);

    @Autowired
    private CashierService cashierService;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private EntityManager entityManager;

    private Session session;
    private User cashier;
    private Product product;

    @BeforeEach
    void createFixtures() {
        StaffAccount waiter = new StaffAccount();
        waiter.setRole(UserRole.WAITER);
        entityManager.persist(waiter);

        StaffAccount cashierAccount = new StaffAccount();
        cashierAccount.setRole(UserRole.CASHIER);
        entityManager.persist(cashierAccount);

        String identifier = UUID.randomUUID().toString();
        cashier = new User();
        cashier.setUsername("payment-test-" + identifier);
        cashier.setEmail(identifier + "@example.test");
        cashier.setStaffAccount(cashierAccount);
        entityManager.persist(cashier);

        session = Session.builder()
                .waiterStaffAccount(waiter)
                .startedAt(LocalDateTime.now())
                .build();
        entityManager.persist(session);

        Category category = Category.builder().title("Payment regression").build();
        entityManager.persist(category);
        product = Product.builder().title("Fixture dish").category(category)
                .price(new BigDecimal("10.00")).build();
        entityManager.persist(product);
    }

    @Test
    void payingOneOrderKeepsTheOtherOrderSessionOpen() {
        Order first = createOrder(OrderStatus.PREPARED);
        Order second = createOrder(OrderStatus.PREPARED);

        cashierService.setOrderTakeAwayPayedService(first.getId(), cashier.getId());
        entityManager.flush();
        entityManager.clear();

        assertThat(entityManager.find(Session.class, session.getId()).getEndedAt()).isNull();
        assertThat(entityManager.find(Order.class, first.getId()).getStatus()).isEqualTo(OrderStatus.PAID);
        assertThat(entityManager.find(Order.class, second.getId()).getStatus()).isEqualTo(OrderStatus.PREPARED);
        assertThat(remainingOrders()).isEqualTo(1);
    }

    @Test
    void payingTheFinalOrderClosesTheSession() {
        Order first = createOrder(OrderStatus.PREPARED);
        Order second = createOrder(OrderStatus.PREPARED);

        cashierService.setOrderTakeAwayPayedService(first.getId(), cashier.getId());
        cashierService.setOrderTakeAwayPayedService(second.getId(), cashier.getId());
        entityManager.flush();
        entityManager.clear();

        assertThat(entityManager.find(Session.class, session.getId()).getEndedAt()).isNotNull();
        assertThat(entityManager.find(Order.class, first.getId()).getStatus()).isEqualTo(OrderStatus.PAID);
        assertThat(entityManager.find(Order.class, second.getId()).getStatus()).isEqualTo(OrderStatus.PAID);
    }

    @Test
    void terminalOrdersDoNotPreventClosingTheSession() {
        Order payable = createOrder(OrderStatus.PREPARED);
        for (OrderStatus status : TERMINAL_STATUSES) {
            createOrder(status);
        }

        cashierService.setOrderTakeAwayPayedService(payable.getId(), cashier.getId());
        entityManager.flush();
        entityManager.clear();

        assertThat(entityManager.find(Session.class, session.getId()).getEndedAt()).isNotNull();
    }

    @Test
    void countIncludesOnlyNonTerminalOrdersInAnOpenSession() {
        for (OrderStatus status : OrderStatus.values()) {
            createOrder(status);
        }

        assertThat(remainingOrders()).isEqualTo(4);
        session.setEndedAt(LocalDateTime.now());
        assertThat(remainingOrders()).isZero();
    }

    private long remainingOrders() {
        return orderRepository.countBySession_IdAndSession_EndedAtIsNullAndStatusNotIn(
                session.getId(), TERMINAL_STATUSES);
    }

    private Order createOrder(OrderStatus status) {
        Order order = Order.builder().type(OrderType.TAKEAWAY).session(session).status(status).build();
        entityManager.persist(order);
        OrderItem item = OrderItem.builder().order(order).product(product)
                .price(new BigDecimal("10.00")).quantity(1).build();
        entityManager.persist(item);
        entityManager.flush();
        return order;
    }
}

