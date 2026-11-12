package com.ordex.backend.common.entity;

import com.ordex.backend.common.enums.UserRole;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.ColumnDefault;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@NoArgsConstructor
@Entity
@Table(name = "staff_accounts")
public class StaffAccount {

    @Id
    @Getter
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Getter
    @Setter
    @Column(nullable = false)
    @ColumnDefault("true")
    private boolean enabled = true;

    @Setter
    @Getter
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private UserRole role;

    @Getter
    @Setter
    @OneToOne(mappedBy = "staffAccount")
    private User user;

    @Getter
    @Setter
    @OneToOne(mappedBy = "staffAccount", cascade = CascadeType.ALL, orphanRemoval = true)
    private UserProfile userProfile;

    @Getter
    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @Getter
    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public void setUser(User user) {
        this.user = user;
        if (user != null) user.setStaffAccount(this);
    }

    public void setUserProfile(UserProfile userProfile) {
        this.userProfile = userProfile;
        if (userProfile != null) userProfile.setStaffAccount(this);
    }
}
