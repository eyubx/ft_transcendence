package com.ordex.backend.common.repository;
import com.ordex.backend.common.entity.CashierShift;


import jakarta.persistence.LockModeType;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface CashierShiftReposiptory extends JpaRepository<CashierShift, Long> {

    Optional<CashierShift> findOneByCashier_IdAndEndedAtIsNull(long cashierId);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("""
    select s from CashierShift s
    where s.cashier.id = :cashierId
      and s.endedAt is null
    """)
    Optional<CashierShift> findByCashier_IdAndEndedAtIsNull(
            @Param("cashierId") long cashierId
    );

   
}
