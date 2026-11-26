package com.ordex.backend.account.dto.admin;

import com.ordex.backend.common.entity.User;
import com.ordex.backend.common.enums.UserRole;
import java.time.LocalDateTime;

public record ManagedUserResponse(Long id, String firstname, String lastname,
        String email, String username, UserRole role, boolean pendingApproval, boolean onboarded, LocalDateTime createdAt) {
    public static ManagedUserResponse from(User user) {
        var profile = user.getUserProfile();
        return new ManagedUserResponse(user.getId(), profile == null ? "" : profile.getFirstName(),
                profile == null ? "" : profile.getLastName(), user.getEmail(), user.getUsername(),
                user.getStaffAccount().getRole(), user.isPendingApproval(), user.isOnboarded(), user.getCreatedAt());
    }
}
