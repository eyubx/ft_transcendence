package com.ordex.backend.account.dto.admin;

import com.ordex.backend.common.enums.UserRole;
import jakarta.validation.constraints.NotNull;

public record ApproveUserRequest(@NotNull UserRole role) {}
