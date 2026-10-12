package com.ordex.backend.menu.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.ordex.backend.common.repository.SupplementRepository;
import com.ordex.backend.menu.projection.SupplementProjection;

@Service 
public class MenuSupplementService {
    private  final SupplementRepository supplementRepository;
    
    public MenuSupplementService(SupplementRepository supplementRepository){
        this.supplementRepository = supplementRepository;
    }

    public  List<SupplementProjection> getSumpplements(){
        return supplementRepository.findSupplementBy();
    }
}
