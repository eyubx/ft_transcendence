package com.ordex.backend.menu.service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.ordex.backend.common.repository.SupplementProductRepository;
import com.ordex.backend.menu.projection.SupplementProductProjection;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class SupplementProductService {
    private final SupplementProductRepository supplementProductRepository;

    public Map<Object, List<SupplementProductProjection>> getSupplementProduct(Long id) {
        return supplementProductRepository.findByProductIdAndStatusTrue(id).stream()
                .collect(Collectors.groupingBy(sp -> sp.getSupplement().getType()));
    }
}
