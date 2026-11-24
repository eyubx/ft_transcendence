package com.ordex.backend.category.service;

import java.util.List;

import com.ordex.backend.category.api.dto.CategoryRequest;
import com.ordex.backend.category.api.dto.CategoryResponse;

public interface CategoryService {

    List<CategoryResponse> getCategories();

    CategoryResponse createCategory(CategoryRequest request);

    CategoryResponse updateCategory(Long id, CategoryRequest request);

    void deleteCategory(Long id);
}
