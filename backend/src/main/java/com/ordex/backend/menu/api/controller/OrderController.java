package com.ordex.backend.menu.api.controller;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ordex.backend.menu.api.dto.InnerOrderService;
import com.ordex.backend.menu.api.dto.OrderRequest;
import com.ordex.backend.menu.service.OrderService;

import org.springframework.web.bind.annotation.RequestBody;

@RestController 
@RequestMapping("/api/menu")
public class OrderController {
    private  final OrderService orderService;

    public OrderController(OrderService orderService) {
            this.orderService = orderService;
    }
    @PostMapping("/orders")
    public  InnerOrderService createOrder(@AuthenticationPrincipal Long waiterId,@Validated  @RequestBody  OrderRequest order) {
        return orderService.createOrder(waiterId, order);
    }

}

    