package com.ordex.backend.menu.api.controller;

import org.springframework.web.bind.annotation.RestController;

import com.ordex.backend.menu.service.SessionService;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@RestController
@RequestMapping("/api/menu/tables")
@RequiredArgsConstructor
public class SessionController {
    private final SessionService sessionService;

    @PostMapping("/{id}/session")
    public void postMethodName(@PathVariable Long id) {
        sessionService.createSession(id);
    }

}
