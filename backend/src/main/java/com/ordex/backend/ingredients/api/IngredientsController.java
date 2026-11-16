
package com.ordex.backend.ingredients.api;

import com.ordex.backend.common.enums.StockStatus;
import com.ordex.backend.ingredients.api.dto.CreateIngredientRequest;
import com.ordex.backend.ingredients.api.dto.IngredientResponse;
import com.ordex.backend.ingredients.api.dto.InventoryStatsResponse;
import com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest;
import com.ordex.backend.ingredients.service.IngredientService;
import com.ordex.backend.stockmovement.api.dto.IngredientMovementResponse;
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

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.access.prepost.PreAuthorize;

import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@RestController
@Validated
@RequestMapping("/api/stock")
@RequiredArgsConstructor
@PreAuthorize("hasAuthority('MANAGER')")
public class IngredientsController {

    private static final int MAX_PAGE_SIZE = 100;

    private final IngredientService stockService;
    private final IngredientMovementService movementService;

    // ============================================================
    // GET INGREDIENTS
    // Search + Status + Pagination
    // Always sorted by name ASC
    // ============================================================

    @GetMapping("/ingredients")
    public ResponseEntity<Page<IngredientResponse>> getIngredients(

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
            StockStatus status) {

        Pageable pageable = PageRequest.of(
                page,
                size,
                Sort.by(Sort.Direction.ASC, "name")
        );

        return ResponseEntity.ok(
                stockService.getIngredients(pageable, search, status)
        );
    }

    // ============================================================
    // GET INGREDIENT
    // ============================================================

    @GetMapping("/ingredients/{id}")
    public ResponseEntity<IngredientResponse> getIngredient(
            @PathVariable
            @Positive(message = "Ingredient ID must be positive")
            Long id) {

        return ResponseEntity.ok(stockService.getIngredient(id));
    }

    // ============================================================
    // GET INVENTORY STATISTICS
    // ============================================================

    @GetMapping("/ingredients/stats")
    public ResponseEntity<InventoryStatsResponse> getInventoryStats() {

        return ResponseEntity.ok(stockService.getInventoryStats());
    }

    // ============================================================
    // CREATE INGREDIENT
    // ============================================================

    @PostMapping("/ingredients")
    public ResponseEntity<IngredientResponse> createIngredient(
            @Valid @RequestBody CreateIngredientRequest request,
            @AuthenticationPrincipal Long actorId) {

        IngredientResponse ingredient =
                stockService.createIngredient(request, actorId);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ingredient);
    }

    // ============================================================
    // UPDATE INGREDIENT
    // ============================================================

    @PutMapping("/ingredients/{id}")
    public ResponseEntity<IngredientResponse> updateIngredient(
            @PathVariable
            @Positive(message = "Ingredient ID must be positive")
            Long id,

            @Valid @RequestBody UpdateIngredientRequest request,

            @AuthenticationPrincipal Long actorId) {

        return ResponseEntity.ok(
                stockService.updateIngredient(id, request, actorId)
        );
    }

    // ============================================================
    // ARCHIVE INGREDIENT
    // ============================================================

    @DeleteMapping("/ingredients/{id}")
    public ResponseEntity<Void> deleteIngredient(
            @PathVariable
            @Positive(message = "Ingredient ID must be positive")
            Long id) {

        stockService.deleteIngredient(id);

        return ResponseEntity.noContent().build();
    }

    // ============================================================
    // RECORD A MOVEMENT (usage / waste / adjustment)
    // Stock is never written directly: every change is an auditable entry.
    // ============================================================

    @PostMapping("/ingredients/{id}/movements")
    public ResponseEntity<IngredientMovementResponse> recordMovement(
            @PathVariable
            @Positive(message = "Ingredient ID must be positive")
            Long id,

            @Valid @RequestBody RecordMovementRequest request,

            @AuthenticationPrincipal Long actorId) {

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(movementService.recordMovement(id, request, actorId));
    }

    // ============================================================
    // RESTORE INGREDIENT
    // ============================================================

    @PatchMapping("/ingredients/{id}/restore")
    public ResponseEntity<Void> restoreIngredient(
            @PathVariable
            @Positive(message = "Ingredient ID must be positive")
            Long id) {

        stockService.restoreIngredient(id);

        return ResponseEntity.noContent().build();
    }
}
