package com.ordex.backend.menu.api.controller;

import org.springframework.web.bind.annotation.RestController;

import com.ordex.backend.menu.service.SessionService;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;


@RestController 
@RequestMapping("/api/menu")
@RequiredArgsConstructor 
public class SessionController {
    private final SessionService sessionService;


    @PostMapping("/session/{id}")
    public void  postMethodName(@PathVariable Long id) {
        System.out.println("\n\n\n");
        System.out.println("session was created");
        System.out.println("\n\n\n");
            sessionService.createSession(id);
    }   
    
}
