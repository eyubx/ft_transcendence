package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.Notification;
import com.ordex.backend.common.enums.UserRole;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findByCreatedAtGreaterThanEqualAndCreatedAtLessThanAndRoleAndReadFalseOrderByCreatedAtDescIdDesc(
            LocalDateTime start,
            LocalDateTime end,
            UserRole role
    );}
