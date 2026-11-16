package com.ordex.backend.product.api;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.ordex.backend.product.dto.ProductCategoryRequest;
import com.ordex.backend.product.dto.ProductResponse.CategoryResponse;
import com.ordex.backend.product.service.ProductCategoryService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@PreAuthorize("hasAnyAuthority('MANAGER', 'CHEF')")
@RequestMapping("/api/stock/products/categories")
@RequiredArgsConstructor
public class ProductCategoryController {
    private final ProductCategoryService categoryService;

    @GetMapping({"", "/"})
    public List<CategoryResponse> getCategories() {
        return categoryService.getCategories();
    }

    @PostMapping({"", "/"})
    public ResponseEntity<CategoryResponse> createCategory(@Valid @RequestBody ProductCategoryRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(categoryService.createCategory(request));
    }

    @PutMapping("/{id}")
    public CategoryResponse updateCategory(@PathVariable Long id, @Valid @RequestBody ProductCategoryRequest request) {
        return categoryService.updateCategory(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCategory(@PathVariable Long id) {
        categoryService.deleteCategory(id);
        return ResponseEntity.noContent().build();
    }
}
