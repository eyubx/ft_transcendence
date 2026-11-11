package com.ordex.backend.account.dto.profile;

import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

public record ChangePinRequest(
        boolean enablePin,
        @Pattern(regexp = "\\d{4}") String pin,
        @Pattern(regexp = "\\d{4}") String confirmPin
) {

    public ChangePinRequest {
        if (pin != null && !pin.isBlank() && !enablePin) {
            enablePin = true;
        }
    }

    @AssertTrue(message = "PIN and Confirm PIN must match when enabling or changing PIN")
    public boolean isPinValid() {
        if (!enablePin) {
            return true;
        }
        return pin != null && pin.equals(confirmPin);
    }
}
