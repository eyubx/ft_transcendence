package com.ordex.backend.menu.api.controller;

import org.springframework.web.bind.annotation.RestController;

import com.ordex.backend.menu.service.SessionService;
import lombok.RequiredArgsConstructor;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@RestController
@RequestMapping("/api/menu/tables")
@RequiredArgsConstructor
@PreAuthorize("hasAnyAuthority('WAITER','MANAGER')")
public class SessionController {
    private final SessionService sessionService;

    @PostMapping("/{id}/session")
    public Long dinInSession(@AuthenticationPrincipal Long waiterId, @PathVariable Long id) {
        return sessionService.dinInSession(waiterId, id);
    }

    @PostMapping("/session")
    public Long takeAwaySession(@AuthenticationPrincipal Long waiterId) {
        return sessionService.takeAwaySession(waiterId);
    }

}
