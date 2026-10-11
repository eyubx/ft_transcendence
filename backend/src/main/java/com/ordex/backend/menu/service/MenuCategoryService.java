package com.ordex.backend.menu.service;
import  java.util.*;

import org.springframework.stereotype.Service;

import com.ordex.backend.common.repository.MenuCategoryRepository;
import com.ordex.backend.menu.projection.*;

@Service 
public class MenuCategoryService {
    private final MenuCategoryRepository menuCategoryReposiptory;
    
    public  MenuCategoryService(MenuCategoryRepository menuCategoryReposiptory){
        this.menuCategoryReposiptory = menuCategoryReposiptory;
    }

    public List<CategoryProjection> getCategries(){
        return  menuCategoryReposiptory.findCategoriesBy();
    }
}
