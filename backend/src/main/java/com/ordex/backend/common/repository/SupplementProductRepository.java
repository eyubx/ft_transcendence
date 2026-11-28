package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.SupplementProduct;
import com.ordex.backend.menu.projection.SupplementProductProjection;

import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SupplementProductRepository extends JpaRepository<SupplementProduct, Long> {
    @EntityGraph(attributePaths = { "supplement" })
    List<SupplementProductProjection> findByProductIdAndStatusTrue(Long productId);

    Optional<SupplementProduct> findByProductIdAndSupplementId(Long productId, Long supplementxId);

    @EntityGraph(attributePaths = "supplement")
    List<SupplementProduct> findByProductId(Long productId);

    @EntityGraph(attributePaths = "supplement")
    List<SupplementProduct> findByProductIdIn(List<Long> productIds);

    boolean existsBySupplementId(Long supplementId);
}
