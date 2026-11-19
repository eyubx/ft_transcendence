package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.Supplement;
import org.springframework.data.jpa.repository.JpaRepository;
import  com.ordex.backend.menu.projection.*;
import java.util.List;

public interface SupplementRepository extends JpaRepository<Supplement, Long> {
    List<SupplementProjection> findSupplementBy();
}
