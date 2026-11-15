package com.ordex.backend.stockmovement.api.dto;

import java.math.BigDecimal;

import com.ordex.backend.common.enums.MovementType;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

/**
 * Body of {@code POST /api/stock/ingredients/{id}/movements}.
 *
 * <p>{@code quantity} is the magnitude for {@code USAGE} and {@code WASTE}
 * (always a decrease) and a signed delta for {@code ADJUSTMENT}
 * (positive = increase, negative = decrease).</p>
 */
@Data
public class RecordMovementRequest {

    @NotNull(message = "Movement type is required")
    private MovementType movementType;

    @NotNull(message = "Quantity is required")
    @DecimalMin(value = "0", inclusive = false, message = "Quantity must be greater than zero")
    private BigDecimal quantity;

    @DecimalMin(value = "0", message = "Price cannot be negative")
    private BigDecimal price;

    @Size(max = 255, message = "Reason cannot exceed 255 characters")
    private String reason;
}
