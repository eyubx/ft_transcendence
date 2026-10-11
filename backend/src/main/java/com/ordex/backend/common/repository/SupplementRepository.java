package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.Supplement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import  com.ordex.backend.menu.projection.*;
import java.util.List;

@Repository
public interface SupplementRepository extends JpaRepository<Supplement, Long> {
    List<SupplementProjection> findSupplementBy();
}
