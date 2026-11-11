package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.StaffAccount;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface StaffAccountRepository extends JpaRepository<StaffAccount, Long> {
    Optional<StaffAccount> findByUserId(Long userId);
}
