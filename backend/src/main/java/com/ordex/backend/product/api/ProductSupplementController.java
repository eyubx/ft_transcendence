package com.ordex.backend.product.api;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.ordex.backend.product.dto.ProductResponse.SupplementResponse;
import com.ordex.backend.product.dto.SupplementRequest;
import com.ordex.backend.product.service.ProductSupplementService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@PreAuthorize("hasAnyAuthority('MANAGER', 'CHEF')")
@RequestMapping("/api/stock/products/supplements")
@RequiredArgsConstructor
public class ProductSupplementController {
    private final ProductSupplementService supplementService;

    @GetMapping({"", "/"})
    public List<SupplementResponse> getSupplements() {
        return supplementService.getSupplements();
    }

    @PostMapping({"", "/"})
    public ResponseEntity<SupplementResponse> createSupplement(@Valid @RequestBody SupplementRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(supplementService.createSupplement(request));
    }

    @PutMapping("/{id}")
    public SupplementResponse updateSupplement(@PathVariable Long id, @Valid @RequestBody SupplementRequest request) {
        return supplementService.updateSupplement(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSupplement(@PathVariable Long id) {
        supplementService.deleteSupplement(id);
        return ResponseEntity.noContent().build();
    }
}
