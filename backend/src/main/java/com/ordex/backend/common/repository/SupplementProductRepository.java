package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.SupplementProduct;
import com.ordex.backend.menu.projection.SupplementProductProjection;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SupplementProductRepository extends JpaRepository<SupplementProduct, Long> {
    Optional<SupplementProduct> findByProductIdAndSupplementId(
    Long productId,
    Long supplementId
);
   List<SupplementProductProjection> findAllProjectedByProduct_Id(Long productId);
}


