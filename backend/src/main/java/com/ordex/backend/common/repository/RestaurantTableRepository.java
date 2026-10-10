package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.RestaurantTable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RestaurantTableRepository extends JpaRepository<RestaurantTable, Long> {
    boolean countByStatusTrue();
    boolean countByStatusFalse();
    boolean countByNeedAttentionTrue();
}
