package com.ordex.backend.common.repository;


import com.ordex.backend.common.entity.CashierShift;
import com.ordex.backend.common.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CashierShiftReposiptory extends JpaRepository<CashierShift, Long> {

    Optional<CashierShift> findByCashier_IdAndEndedAtIsNull(long Cashier_Id);
    Optional<CashierShift> findByCashier_Id(long cashier);
}
