package com.ordex.backend.stockmovement.api;

import java.util.List;

import com.ordex.backend.common.enums.MovementType;
import com.ordex.backend.stockmovement.api.dto.IngredientMovementResponse;
import com.ordex.backend.stockmovement.api.dto.MovementStatsResponse;
import com.ordex.backend.stockmovement.api.dto.RecordMovementRequest;
import com.ordex.backend.stockmovement.service.IngredientMovementService;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@RestController
@Validated
@RequestMapping("/api/stock/movements")
@RequiredArgsConstructor
@PreAuthorize("hasAuthority('MANAGER')")
public class StockMovementController {

    private static final int MAX_PAGE_SIZE = 100;

    private final IngredientMovementService ingredientMovementService;

    @GetMapping
    public ResponseEntity<Page<IngredientMovementResponse>> getMovements(
            @RequestParam(defaultValue = "0")
            @Min(value = 0, message = "Page cannot be negative")
            int page,

            @RequestParam(defaultValue = "10")
            @Min(value = 1, message = "Page size must be at least 1")
            @Max(value = MAX_PAGE_SIZE, message = "Page size cannot exceed 100")
            int size,

            @RequestParam(required = false)
            @Size(max = 100, message = "Search cannot exceed 100 characters")
            String search,

            @RequestParam(required = false)
            MovementType movementType) {

        Pageable pageable = PageRequest.of(
                page,
                size,
                Sort.by(Sort.Direction.DESC, "createdAt", "id"));

        return ResponseEntity.ok(
                ingredientMovementService.getMovements(pageable, search, movementType));
    }

    @GetMapping("/stats")
    public ResponseEntity<MovementStatsResponse> getMovementStats() {
        return ResponseEntity.ok(ingredientMovementService.getMovementStats());
    }

    @GetMapping("/ingredient/{ingredientId}")
    public ResponseEntity<List<IngredientMovementResponse>> getMovementsByIngredient(
            @PathVariable
            @Positive(message = "Ingredient ID must be positive")
            Long ingredientId) {

        return ResponseEntity.ok(
                ingredientMovementService.getMovementsByIngredient(ingredientId));
    }
}
