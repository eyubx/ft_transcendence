package com.ordex.backend.product.service;

import java.util.List;
import java.util.Map;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ordex.backend.common.entity.Category;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.common.exception.ApiValidationException;
import com.ordex.backend.common.repository.CategoryRepository;
import com.ordex.backend.common.repository.ProductRepository;
import com.ordex.backend.product.dto.ProductCategoryRequest;
import com.ordex.backend.product.dto.ProductResponse.CategoryResponse;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProductCategoryService {
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;

    @Transactional(readOnly = true)
    public List<CategoryResponse> getCategories() {
        return categoryRepository.findAll(Sort.by("title").ascending().and(Sort.by("id")))
                .stream().map(this::toResponse).toList();
    }

    @Transactional
    public CategoryResponse createCategory(ProductCategoryRequest request) {
        validateTitle(request.title(), -1L);
        var category = Category.builder().title(request.title()).build();
        return toResponse(categoryRepository.save(category));
    }

    @Transactional
    public CategoryResponse updateCategory(Long id, ProductCategoryRequest request) {
        var category = findCategory(id);
        validateTitle(request.title(), id);
        category.setTitle(request.title());
        return toResponse(category);
    }

    @Transactional
    public void deleteCategory(Long id) {
        var category = findCategory(id);
        if (productRepository.existsByCategoryId(id)) throw categoryInUse();
        try {
            categoryRepository.delete(category);
            categoryRepository.flush();
        } catch (DataIntegrityViolationException exception) {
            throw categoryInUse();
        }
    }

    private Category findCategory(Long id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Product category not found."));
    }

    private void validateTitle(String title, Long id) {
        if (categoryRepository.existsByTitleIgnoreCaseAndIdNot(title, id)) {
            throw new ApiValidationException(Map.of("title", "A product category with this name already exists."));
        }
    }

    private ApiException categoryInUse() {
        return new ApiException(HttpStatus.CONFLICT,
                "This category is used by products, including deleted products, and cannot be deleted.");
    }

    private CategoryResponse toResponse(Category category) {
        return new CategoryResponse(category.getId(), category.getTitle());
    }
}
