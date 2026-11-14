package com.ordex.backend.account.dto.profile;

import jakarta.validation.constraints.NotNull;
import org.springframework.web.multipart.MultipartFile;

public record UploadAvatar(
        @NotNull MultipartFile avatar
        ) {
}
