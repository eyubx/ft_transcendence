package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.Category;
import com.ordex.backend.menu.projection.CategoryProjection;

import org.springframework.data.jpa.repository.JpaRepository;


import java.util.*;

public interface MenuCategoryRepository extends JpaRepository<Category, Long> {
    Optional<Category> findByTitle(String title);
    List<CategoryProjection> findCategoriesBy();
}
