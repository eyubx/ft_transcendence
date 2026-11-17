package com.ordex.backend.menu.api.controller;

import org.springframework.web.bind.annotation.RestController;

import com.ordex.backend.menu.service.SessionService;

import lombok.RequiredArgsConstructor;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@RestController
@RequestMapping("/api/menu/tables")
@RequiredArgsConstructor
public class SessionController {
    private final SessionService sessionService;

    @PostMapping("/{id}/session")
    public Long dinInSession(@AuthenticationPrincipal Long waiterId,  @PathVariable Long id) {
        System.out.println("dinInSession session was created");
        return sessionService.dinInSession(waiterId, id);
    }

    @PostMapping("/session")
    public Long takeAwaySession(@AuthenticationPrincipal Long waiterId) {
        System.out.println("takeAwaySession session was created");
        return sessionService.takeAwaySession(waiterId);
    }
    @DeleteMapping("/{id}/session")
    public void deleteSession(@PathVariable Long id) {
        sessionService.deleteSession(id);
    }

}
