package com.ordex.backend.category.service;

import java.util.List;

import com.ordex.backend.category.api.dto.CategoryRequest;
import com.ordex.backend.category.api.dto.CategoryResponse;
import com.ordex.backend.common.entity.IngredientCategory;
import com.ordex.backend.common.exception.ResourceNotFoundException;
import com.ordex.backend.common.repository.IngredientCategoryRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CategoryServiceImpl implements CategoryService {

    private final IngredientCategoryRepository categoryRepository;

    @Override
    public List<CategoryResponse> getCategories() {
        return categoryRepository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    @Transactional
    public CategoryResponse createCategory(CategoryRequest request) {
        IngredientCategory category = IngredientCategory.builder()
                .title(request.getTitle().trim())
                .build();

        return toResponse(categoryRepository.save(category));
    }

    @Override
    @Transactional
    public CategoryResponse updateCategory(Long id, CategoryRequest request) {
        IngredientCategory category = findCategory(id);

        category.setTitle(request.getTitle().trim());

        return toResponse(categoryRepository.save(category));
    }

    @Override
    @Transactional
    public void deleteCategory(Long id) {
        categoryRepository.delete(findCategory(id));
    }

    private IngredientCategory findCategory(Long id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + id));
    }

    private CategoryResponse toResponse(IngredientCategory category) {
        return CategoryResponse.builder()
                .id(category.getId())
                .title(category.getTitle())
                .build();
    }
}
