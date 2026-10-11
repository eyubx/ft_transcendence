package com.ordex.backend.menu.api;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ordex.backend.menu.projection.SupplementProjection;
import com.ordex.backend.menu.service.MenuSupplementService;

@RestController 
@RequestMapping("/api/menu")
public class MenuSupplementController {
    private final MenuSupplementService menuSupplementService;

    public MenuSupplementController(MenuSupplementService menuSupplementService) {
        this.menuSupplementService  = menuSupplementService;
    }
    @GetMapping("/supplements")
    public List<SupplementProjection> getSupplements() {
        return  menuSupplementService.getSumpplements();
    }
}
