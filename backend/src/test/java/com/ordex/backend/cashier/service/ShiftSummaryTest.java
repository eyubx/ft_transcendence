package com.ordex.backend.cashier.service;

import com.ordex.backend.cashier.dto.ShiftSummaryResponse;
import com.ordex.backend.cashier.mappingDto.OrdersMapping;
import com.ordex.backend.common.entity.*;
import com.ordex.backend.common.enums.OrderStatus;
import com.ordex.backend.common.enums.OrderType;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.common.repository.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.NullSource;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.data.domain.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

class ShiftSummaryTest {
    private final CashierShiftReposiptory shifts = mock(CashierShiftReposiptory.class);
    private final OrderRepository orders = mock(OrderRepository.class);
    private final OrderItemRepository items = mock(OrderItemRepository.class);
    private final OrdersMapping mapping = new OrdersMapping(orders, items);
    private final ShiftServceImpl service = new ShiftServceImpl(shifts, orders, mapping);

    @BeforeEach
    void activeShift() {
        CashierShift shift = new CashierShift();
        shift.setId(7L);
        shift.setTotalSales(new BigDecimal("900.00"));
        // The report must not load the shift's complete order collection.
        shift.setOrder(null);
        when(shifts.findByCashier_IdAndEndedAtIsNull(1L)).thenReturn(Optional.of(shift));
    }

    @Test
    void batchesOnlyCurrentPageAndPreservesTotalsAndPagination() {
        Order first = order(20L);
        Order second = order(19L);
        Pageable pageable = PageRequest.of(1, 2, Sort.by(Sort.Direction.DESC, "paidAt", "id"));
        when(orders.findByCashierShift_IdAndStatus(7L, OrderStatus.PAID, pageable))
                .thenReturn(new PageImpl<>(List.of(first, second), pageable, 25));
        when(items.findWithSupplementsByOrderIds(List.of(20L, 19L)))
                .thenReturn(List.of(item(first, "10", "2", "0", "3"),
                        item(second, "7"), item(first, "4")));

        ShiftSummaryResponse result = service.getshiftSummary(1L, 1, 2);

        assertThat(result.totalOrders()).isEqualTo(25);
        assertThat(result.totalSales()).isEqualByComparingTo("900");
        assertThat(result.recentOrdersList().getNumber()).isEqualTo(1);
        assertThat(result.recentOrdersList().getTotalPages()).isEqualTo(13);
        assertThat(result.recentOrdersList().getContent()).satisfiesExactly(
                row -> {
                    assertThat(row.orderId()).isEqualTo(20L);
                    assertThat(row.amount()).isEqualByComparingTo("19");
                    assertThat(row.type()).isEqualTo(OrderType.DINE_IN);
                    assertThat(row.time()).isEqualTo(first.getPaidAt());
                },
                row -> assertThat(row.amount()).isEqualByComparingTo("7"));
        verify(items).findWithSupplementsByOrderIds(List.of(20L, 19L));
        verifyNoMoreInteractions(items);
    }

    @Test
    void emptyPageSkipsItemQueryAndPreservesOverallCount() {
        Pageable pageable = PageRequest.of(3, 10);
        when(orders.findByCashierShift_IdAndStatus(eq(7L), eq(OrderStatus.PAID), any(Pageable.class)))
                .thenReturn(new PageImpl<>(List.of(), pageable, 25));

        ShiftSummaryResponse result = service.getshiftSummary(1L, 3, 10);

        assertThat(result.recentOrdersList().getContent()).isEmpty();
        assertThat(result.totalOrders()).isEqualTo(25);
        verifyNoInteractions(items);
    }

    @Test
    void retainsZeroAmountForOrderWithoutItems() {
        Order order = order(20L);
        when(orders.findByCashierShift_IdAndStatus(eq(7L), eq(OrderStatus.PAID), any(Pageable.class)))
                .thenReturn(new PageImpl<>(List.of(order)));
        when(items.findWithSupplementsByOrderIds(List.of(20L))).thenReturn(List.of());

        assertThat(service.getshiftSummary(1L, 0, 10).recentOrdersList()
                .getContent().getFirst().amount()).isEqualByComparingTo("0");
    }

    @ParameterizedTest
    @NullSource
    @ValueSource(strings = "-1")
    void rejectsInvalidItemPrice(String price) {
        Order order = order(20L);
        OrderItem item = item(order, "5");
        item.setPrice(price == null ? null : new BigDecimal(price));
        when(items.findWithSupplementsByOrderIds(List.of(20L))).thenReturn(List.of(item));

        assertThatThrownBy(() -> mapping.calculateOrderTotals(List.of(order)))
                .isInstanceOf(ApiException.class).hasMessage("INVALID_ITEM_PRICE");
    }

    @ParameterizedTest
    @NullSource
    @ValueSource(strings = "-1")
    void rejectsInvalidSupplementPrice(String price) {
        Order order = order(20L);
        OrderItem item = item(order, "5", "0");
        item.getSupplements().getFirst().setPrice(price == null ? null : new BigDecimal(price));
        when(items.findWithSupplementsByOrderIds(List.of(20L))).thenReturn(List.of(item));

        assertThatThrownBy(() -> mapping.calculateOrderTotals(List.of(order)))
                .isInstanceOf(ApiException.class).hasMessage("INVALID_ITEM_PRICE");
    }

    private Order order(long id) {
        return Order.builder().id(id).status(OrderStatus.PAID).type(OrderType.DINE_IN)
                .paidAt(LocalDateTime.of(2026, 10, 12, 10, 0)).build();
    }

    private OrderItem item(Order order, String price, String... supplementPrices) {
        OrderItem item = OrderItem.builder().order(order).price(new BigDecimal(price)).build();
        for (String supplementPrice : supplementPrices) {
            item.getSupplements().add(OrderItemSupplement.builder()
                    .orderItem(item).price(new BigDecimal(supplementPrice)).build());
        }
        return item;
    }
}
