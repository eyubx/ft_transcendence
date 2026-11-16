package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {
    Optional<Category> findByTitle(String title);

    boolean existsByTitleIgnoreCaseAndIdNot(String title, Long id);
}
