package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.RestaurantTable;

import com.ordex.backend.menu.projection.ResturantTableProjection;
import jakarta.persistence.LockModeType;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.*;

@Repository
public interface RestaurantTableRepository extends JpaRepository<RestaurantTable, Long> {
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("""
        select table from RestaurantTable table
        where table.id in :id 
    """)
    Optional<RestaurantTable> findByIdForUpdate(Long id);
    
    List<ResturantTableProjection> findRestaurantTableBy();
}
