package com.ordex.backend.common.repository;

import com.ordex.backend.menu.ProductProjection.*;
import com.ordex.backend.common.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

<<<<<<< HEAD
=======
import java.util.List;


>>>>>>> 1c3cd8a5 (reduce products api)
@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    List<ProductProjection> findProdcutsBy() ;
}
