package com.ordex.backend.common.entity;

import jakarta.persistence.*;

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

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String username;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(name = "password")
    private String password;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private UserRole role;

    @OneToMany(mappedBy = "cashier", fetch = FetchType.LAZY)
    private List<CashierShift> cashierShifts = new ArrayList<>();

    @Column(nullable = false)
    @ColumnDefault("true")
    private boolean enabled = true;

    @Column(name = "requires_pin", nullable = false)
    @ColumnDefault("false")
    private boolean requiresPin = false;

    @Column(name = "pin")
    private String pin;

    @Column(name = "failed_pin_attempts", nullable = false)
    @ColumnDefault("0")
    private int failedPinAttempts = 0;

    @Column(name = "pin_locked", nullable = false)
    @ColumnDefault("false")
    private boolean pinLocked = false;

    @Column(name = "setup_token", unique = true, length = 255)
    private String setupToken;

    @Column(name = "setup_token_expires_at")
    private Instant setupTokenExpiresAt;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    
    public User() {
    }

    public Long getId() {
        return id;
    }

    public String getUsername() {
        return username;
    }

    public String getEmail() {
        return email;
    }

    public String getPassword() {
        return password;
    }

    public UserRole getRole() {
        return role;
    }

    public List<CashierShift> getCashierShifts() {
        return cashierShifts;
    }

    public boolean isEnabled() {
        return enabled;
    }

    public boolean isRequiresPin() {
        return requiresPin;
    }

    public String getPin() {
        return pin;
    }

    public int getFailedPinAttempts() {
        return failedPinAttempts;
    }

    public boolean isPinLocked() {
        return pinLocked;
    }

    public String getSetupToken() {
        return setupToken;
    }

    public Instant getSetupTokenExpiresAt() {
        return setupTokenExpiresAt;
    }


    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }



    public void setUsername(String username) {
        this.username = username;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public void setRole(UserRole role) {
        this.role = role;
    }

    public void setEnabled(boolean enabled) {
        this.enabled = enabled;
    }

    public void setRequiresPin(boolean requiresPin) {
        this.requiresPin = requiresPin;
    }

    public void setPin(String pin) {
        this.pin = pin;
    }

    public void setFailedPinAttempts(int failedPinAttempts) {
        this.failedPinAttempts = failedPinAttempts;
    }

    public boolean isOnboarded() {
        return this.password != null;
    }

    public void setPinLocked(boolean pinLocked) {
        this.pinLocked = pinLocked;
    }

    public void setSetupToken(String setupToken) {
        this.setupToken = setupToken;
    }

    public void setSetupTokenExpiresAt(Instant setupTokenExpiresAt) {
        this.setupTokenExpiresAt = setupTokenExpiresAt;
    }



}
