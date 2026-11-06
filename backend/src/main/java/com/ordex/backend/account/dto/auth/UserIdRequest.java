package com.ordex.backend.account.dto.auth;

import jakarta.validation.constraints.NotNull;

public record UserIdRequest(@NotNull Long userId) {

}
