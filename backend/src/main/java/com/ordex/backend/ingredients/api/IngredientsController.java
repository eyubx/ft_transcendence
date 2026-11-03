package com.ordex.backend.ingredients.api;

import com.ordex.backend.common.enums.StockStatus;
import com.ordex.backend.ingredients.api.dto.CreateIngredientRequest;
import com.ordex.backend.ingredients.api.dto.IngredientResponse;
import com.ordex.backend.ingredients.api.dto.InventoryStatsResponse;
import com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest;
import com.ordex.backend.ingredients.service.ingredientsService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/stock")
@RequiredArgsConstructor
public class IngredientsController {

    private final ingredientsService stockService;

    // ============================================================
    // GET INGREDIENTS
    // Search + Status + Pagination + Sorting
    // ============================================================

    @GetMapping("/ingredients")
    public ResponseEntity<Page<IngredientResponse>> getIngredients(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "name") String sortBy,
            @RequestParam(defaultValue = "asc") String direction,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) StockStatus status) {

        Sort.Direction sortDirection =
                direction.equalsIgnoreCase("desc")
                        ? Sort.Direction.DESC
                        : Sort.Direction.ASC;

        Pageable pageable = PageRequest.of(
                page,
                size,
                Sort.by(sortDirection, sortBy));

        return ResponseEntity.ok(
                stockService.getIngredients(
                        pageable,
                        search,
                        status));
    }

    // ============================================================
    // GET INGREDIENT
    // ============================================================

    @GetMapping("/ingredients/{id}")
    public ResponseEntity<IngredientResponse> getIngredient(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                stockService.getIngredient(id));
    }

    // ============================================================
    // GET INVENTORY STATISTICS
    // ============================================================

    @GetMapping("/ingredients/stats")
    public ResponseEntity<InventoryStatsResponse> getInventoryStats() {

        return ResponseEntity.ok(
                stockService.getInventoryStats());
    }

    // ============================================================
    // CREATE INGREDIENT
    // ============================================================

    @PostMapping("/ingredients")
    public ResponseEntity<IngredientResponse> createIngredient(
            @Valid @RequestBody CreateIngredientRequest request) {

        IngredientResponse ingredient =
                stockService.createIngredient(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ingredient);
    }

    // ============================================================
    // UPDATE INGREDIENT
    // ============================================================

    @PutMapping("/ingredients/{id}")
    public ResponseEntity<IngredientResponse> updateIngredient(
            @PathVariable Long id,
            @Valid @RequestBody UpdateIngredientRequest request) {

        return ResponseEntity.ok(
                stockService.updateIngredient(
                        id,
                        request));
    }

    // ============================================================
    // DELETE / ARCHIVE INGREDIENT
    // ============================================================

    @DeleteMapping("/ingredients/{id}")
    public ResponseEntity<Void> deleteIngredient(
            @PathVariable Long id) {

        stockService.deleteIngredient(id);

        return ResponseEntity
                .noContent()
                .build();
    }

    // ============================================================
    // RESTORE INGREDIENT
    // ============================================================

    @PatchMapping("/ingredients/{id}/restore")
    public ResponseEntity<Void> restoreIngredient(
            @PathVariable Long id) {

        stockService.restoreIngredient(id);

        return ResponseEntity
                .noContent()
                .build();
    }
}