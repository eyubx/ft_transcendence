package com.ordex.backend.common.entity;

import jakarta.persistence.*;

import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.ColumnDefault;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import com.ordex.backend.common.enums.UserRole;

import java.time.Instant;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "users")
public class User {

    @Getter
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Getter
    @Setter
    @Column(nullable = false, unique = true)
    private String username;

    @Getter
    @Setter
    @Column(name = "first_name")
    private String firstName;

    @Getter
    @Setter
    @Column(name = "last_name")
    private String lastName;

    @Setter
    @Getter
    @Column(nullable = false, unique = true)
    private String email;

    @Setter
    @Getter
    @Column(name = "avatar_path")
    private String avatarPath;

    @Setter
    @Getter
    @Column(name = "password")
    private String password;

    @Setter
    @Getter
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private UserRole role;

    @Getter
    @OneToMany(mappedBy = "cashier", fetch = FetchType.LAZY)
    private List<CashierShift> cashierShifts = new ArrayList<>();

    @Getter
    @Setter
    @Column(nullable = false)
    @ColumnDefault("true")
    private boolean enabled = true;

    @Setter
    @Getter
    @Column(name = "requires_pin", nullable = false)
    @ColumnDefault("false")
    private boolean requiresPin = false;

    @Setter
    @Getter
    @Column(name = "pin")
    private String pin;

    @Setter
    @Getter
    @Column(name = "failed_pin_attempts", nullable = false)
    @ColumnDefault("0")
    private int failedPinAttempts = 0;

    @Setter
    @Getter
    @Column(name = "pin_locked", nullable = false)
    @ColumnDefault("false")
    private boolean pinLocked = false;

    @Setter
    @Getter
    @Column(name = "setup_token", unique = true)
    private String setupToken;

    @Setter
    @Getter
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

    
    public User() {
    }


    public boolean isOnboarded() {
        return this.password != null;
    }


}
