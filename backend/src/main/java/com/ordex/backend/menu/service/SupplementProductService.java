package com.ordex.backend.menu.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.ordex.backend.common.entity.Supplement;
import com.ordex.backend.common.entity.SupplementProduct;
import com.ordex.backend.common.repository.SupplementProductRepository;
import com.ordex.backend.menu.api.dto.SupplementProductResponse;
import com.ordex.backend.menu.projection.SupplementProductProjection;

import lombok.RequiredArgsConstructor;

@Service 
@RequiredArgsConstructor 
public class SupplementProductService {
    private  final SupplementProductRepository supplementProductRepository; 

    public List<SupplementProductProjection> getSupplementProduct(Long id){
        return supplementProductRepository.findAllProjectedByProduct_Id(id);
    }
}
