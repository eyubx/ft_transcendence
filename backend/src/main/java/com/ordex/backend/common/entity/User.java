package com.ordex.backend.common.entity;

import java.time.Duration;
import java.time.Instant;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.hibernate.annotations.ColumnDefault;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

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
    @Column(name = "pending_approval", nullable = false)
    @ColumnDefault("false")
    private boolean pendingApproval;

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

    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
    @ToString.Exclude
    @EqualsAndHashCode.Exclude
    private List<RefreshToken> refreshTokens = new ArrayList<>();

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

    @JsonIgnore
    public boolean isOnline(Duration window) {
        Instant since = Instant.now().minus(window);
        return refreshTokens.stream().anyMatch(token ->
                token.getRevokedAt() == null && token.getLastAccessedAt() != null
                        && token.getLastAccessedAt().isAfter(since));
    }

    public void clearTokens() {
        Instant now = Instant.now();
        refreshTokens.stream()
                .filter(t -> t.getRevokedAt() == null)
                .forEach(t -> t.setRevokedAt(now));
    }
}
