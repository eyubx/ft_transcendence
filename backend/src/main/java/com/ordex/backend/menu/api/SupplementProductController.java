package com.ordex.backend.menu.api;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ordex.backend.common.entity.SupplementProduct;
import com.ordex.backend.menu.api.dto.SupplementProductResponse;
import com.ordex.backend.menu.projection.SupplementProductProjection;
import com.ordex.backend.menu.service.SupplementProductService;

import lombok.RequiredArgsConstructor;

@RestController 
@RequestMapping("/api/menu")
@RequiredArgsConstructor 
public class SupplementProductController {
    private final SupplementProductService supplementProductService;

    @GetMapping("/products/{id}/supplementproduct")
    public List<SupplementProductProjection> getSupplementProduct(@PathVariable Long id) {
        System.out.println("jwegfjhqew" );
        return  supplementProductService.getSupplementProduct(id);
    }
}
