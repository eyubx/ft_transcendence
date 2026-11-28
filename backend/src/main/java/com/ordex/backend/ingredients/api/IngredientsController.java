package com.ordex.backend.ingredients.api;

import com.ordex.backend.common.enums.StockStatus;
import com.ordex.backend.ingredients.api.dto.CreateIngredientRequest;
import com.ordex.backend.ingredients.api.dto.ExpiringIngredientsResponse;
import com.ordex.backend.ingredients.api.dto.IngredientResponse;
import com.ordex.backend.ingredients.api.dto.InventoryStatsResponse;
import com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest;
import com.ordex.backend.ingredients.service.IngredientService;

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
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@Validated
@RequestMapping("/api/stock/ingredients")
@RequiredArgsConstructor
public class IngredientsController {

    private static final int MAX_PAGE_SIZE = 100;
    private static final String DEFAULT_EXPIRING_WINDOW_DAYS = "7";
    private static final String DEFAULT_EXPIRING_LIMIT = "6";

    private final IngredientService ingredientService;

    @GetMapping
    @PreAuthorize("hasAnyAuthority('MANAGER', 'CHEF')")
    public ResponseEntity<Page<IngredientResponse>> getIngredients(
            @RequestParam(defaultValue = "0")
            @Min(value = 0, message = "Page cannot be negative") int page,

            @RequestParam(defaultValue = "10")
            @Min(value = 1, message = "Page size must be at least 1")
            @Max(value = MAX_PAGE_SIZE, message = "Page size cannot exceed 100") int size,

            @RequestParam(required = false)
            @Size(max = 100, message = "Search cannot exceed 100 characters") String search,

            @RequestParam(required = false) StockStatus status) {

        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.ASC, "name"));

        return ResponseEntity.ok(ingredientService.getIngredients(pageable, search, status));
    }

    @GetMapping("/stats")
    @PreAuthorize("hasAnyAuthority('MANAGER', 'CHEF')")
    public ResponseEntity<InventoryStatsResponse> getInventoryStats() {
        return ResponseEntity.ok(ingredientService.getInventoryStats());
    }

    @GetMapping("/expiring")
    @PreAuthorize("hasAnyAuthority('MANAGER', 'CHEF')")
    public ResponseEntity<ExpiringIngredientsResponse> getExpiringIngredients(
            @RequestParam(defaultValue = DEFAULT_EXPIRING_WINDOW_DAYS)
            @Min(value = 1, message = "Window must be at least 1 day")
            @Max(value = 90, message = "Window cannot exceed 90 days") int withinDays,

            @RequestParam(defaultValue = DEFAULT_EXPIRING_LIMIT)
            @Min(value = 1, message = "Limit must be at least 1")
            @Max(value = 20, message = "Limit cannot exceed 20") int limit) {

        return ResponseEntity.ok(ingredientService.getExpiringIngredients(withinDays, limit));
    }

    @PostMapping
    @PreAuthorize("hasAuthority('MANAGER')")
    public ResponseEntity<IngredientResponse> createIngredient(
            @Valid @RequestBody CreateIngredientRequest request,
            @AuthenticationPrincipal Long actorId) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ingredientService.createIngredient(request, actorId));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('MANAGER')")
    public ResponseEntity<IngredientResponse> updateIngredient(
            @PathVariable @Positive(message = "Ingredient ID must be positive") Long id,
            @Valid @RequestBody UpdateIngredientRequest request,
            @AuthenticationPrincipal Long actorId) {

        return ResponseEntity.ok(ingredientService.updateIngredient(id, request, actorId));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('MANAGER')")
    public ResponseEntity<Void> archiveIngredient(
            @PathVariable @Positive(message = "Ingredient ID must be positive") Long id) {

        ingredientService.deleteIngredient(id);

        return ResponseEntity.noContent().build();
    }
}
