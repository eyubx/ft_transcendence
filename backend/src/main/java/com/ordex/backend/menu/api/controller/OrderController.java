package com.ordex.backend.menu.api.controller;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ordex.backend.menu.api.dto.InnerOrderService;
import com.ordex.backend.menu.api.dto.OrderRequest;
import com.ordex.backend.menu.service.OrderService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.RequestBody;

@RestController 
@RequestMapping("/api/menu")
@PreAuthorize("hasAnyAuthority('WAITER','MANAGER')")
@RequiredArgsConstructor 
public class OrderController {
    private  final OrderService orderService;

    @PostMapping("/orders")
    public  InnerOrderService createOrder(@AuthenticationPrincipal Long waiterId,@Valid  @RequestBody  OrderRequest order) {
        return orderService.createOrder(waiterId, order);
    }

}

    