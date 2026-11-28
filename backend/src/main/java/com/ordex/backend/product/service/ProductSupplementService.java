package com.ordex.backend.product.service;

import java.util.List;
import java.util.Map;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ordex.backend.common.entity.Supplement;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.common.exception.ApiValidationException;
import com.ordex.backend.common.repository.SupplementProductRepository;
import com.ordex.backend.common.repository.SupplementRepository;
import com.ordex.backend.product.dto.ProductResponse.SupplementResponse;
import com.ordex.backend.product.dto.SupplementRequest;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProductSupplementService {
    private final SupplementRepository supplementRepository;
    private final SupplementProductRepository supplementProductRepository;

    @Transactional(readOnly = true)
    public List<SupplementResponse> getSupplements() {
        return supplementRepository.findAll(Sort.by("title").ascending().and(Sort.by("id")))
                .stream().map(this::toResponse).toList();
    }

    @Transactional
    public SupplementResponse createSupplement(SupplementRequest request) {
        validateTitle(request.title(), -1L);
        var supplement = Supplement.builder().title(request.title()).type(request.type()).price(request.price()).build();
        return toResponse(supplementRepository.save(supplement));
    }

    @Transactional
    public SupplementResponse updateSupplement(Long id, SupplementRequest request) {
        var supplement = findSupplement(id);
        validateTitle(request.title(), id);
        supplement.setTitle(request.title());
        supplement.setType(request.type());
        supplement.setPrice(request.price());
        return toResponse(supplement);
    }

    @Transactional
    public void deleteSupplement(Long id) {
        var supplement = findSupplement(id);
        if (supplementProductRepository.existsBySupplementId(id)) throw supplementInUse();
        try {
            supplementRepository.delete(supplement);
            supplementRepository.flush();
        } catch (DataIntegrityViolationException exception) {
            throw supplementInUse();
        }
    }

    private Supplement findSupplement(Long id) {
        return supplementRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Supplement not found."));
    }

    private void validateTitle(String title, Long id) {
        if (supplementRepository.existsByTitleIgnoreCaseAndIdNot(title, id)) {
            throw new ApiValidationException(Map.of("title", "A supplement with this name already exists."));
        }
    }

    private ApiException supplementInUse() {
        return new ApiException(HttpStatus.CONFLICT,
                "This supplement is linked to products and cannot be deleted.");
    }

    private SupplementResponse toResponse(Supplement supplement) {
        return new SupplementResponse(supplement.getId(), supplement.getTitle(), supplement.getType(), supplement.getPrice());
    }
}
