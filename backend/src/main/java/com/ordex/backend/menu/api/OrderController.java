package com.ordex.backend.menu.api;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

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
    public  void createOrder(@RequestBody  OrderRequest order) {
        System.out.println("\n\n\n\n\n");
        System.out.println(order.items());
        System.out.println("\n\n\n\n\n");
        orderService.createOrder(order);
    }

}

    