package com.ordex.backend.common.entity;

import jakarta.persistence.*;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.ColumnDefault;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import com.ordex.backend.common.enums.UserRole;

import java.time.Instant;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@NoArgsConstructor
@Entity
@Table(name = "users")
public class User {

    @Getter
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Getter @Setter
    @Column(nullable = false, unique = true)
    private String username;

    @Getter @Setter
    @Column(nullable = false, unique = true)
    private String email;

    @Getter @Setter
    @Column(name = "password")
    private String password;

    @Getter @Setter
    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "staff_account_id", nullable = false, unique = true)
    private StaffAccount staffAccount;

    @Getter @Setter
    @Column(name = "requires_pin", nullable = false)
    @ColumnDefault("false")
    private boolean requiresPin = false;

    @Getter @Setter
    @Column(name = "pin")
    private String pin;

    @Getter @Setter
    @Column(name = "failed_pin_attempts", nullable = false)
    @ColumnDefault("0")
    private int failedPinAttempts = 0;

    @Getter @Setter
    @Column(name = "pin_locked", nullable = false)
    @ColumnDefault("false")
    private boolean pinLocked = false;

    @Getter @Setter
    @Column(name = "setup_token", unique = true)
    private String setupToken;

    @Getter @Setter
    @Column(name = "setup_token_expires_at")
    private Instant setupTokenExpiresAt;

    @Getter
    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @Getter
    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public boolean isOnboarded() {
        return this.password != null;
    }

    public UserProfile getUserProfile() {
        return staffAccount != null ? staffAccount.getUserProfile() : null;
    }


}
