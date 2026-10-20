package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.RestaurantTable;
import com.ordex.backend.menu.projection.ResturantTableProjection;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RestaurantTableRepository extends JpaRepository<RestaurantTable, Long> {
    int countByStatusTrue();
    int countByStatusFalse();
    int countByNeedAttentionTrue();
    List<ResturantTableProjection> findRestaurantTableBy();
}
