package com.ordex.backend.stock.api;

import com.ordex.backend.common.entity.Ingredient;
import com.ordex.backend.stock.api.dto.CreateIngredientRequest;
import com.ordex.backend.stock.api.dto.IngredientResponse;
import com.ordex.backend.stock.api.dto.UpdateIngredientRequest;
import com.ordex.backend.stock.service.StockService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/stock")
@RequiredArgsConstructor
public class StockController {

    private final StockService stockService;

    @GetMapping("/ingredients")
    public ResponseEntity<List<IngredientResponse>> getIngredients() {

        return ResponseEntity.ok(
                stockService.getIngredients()
        );
    }

    @GetMapping("/ingredients/{id}")
    public ResponseEntity<IngredientResponse> getIngredient(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                stockService.getIngredient(id)
        );
    }

    @PostMapping("/ingredients")
    public ResponseEntity<IngredientResponse> createIngredient(
            @Valid @RequestBody CreateIngredientRequest request) {

        IngredientResponse ingredient
                = stockService.createIngredient(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ingredient);
    }

    @PutMapping("/ingredients/{id}")
    public ResponseEntity<IngredientResponse> updateIngredient(
            @PathVariable Long id,
            @Valid @RequestBody UpdateIngredientRequest request) {

        return ResponseEntity.ok(stockService.updateIngredient(id, request));
    }

    @DeleteMapping("/ingredients/{id}")
    public ResponseEntity<Void> deleteIngredient(
            @PathVariable Long id) {

        stockService.deleteIngredient(id);

        return ResponseEntity
                .noContent()
                .build();
    }
}
