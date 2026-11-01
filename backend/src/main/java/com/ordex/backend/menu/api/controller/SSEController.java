package com.ordex.backend.menu.api.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ordex.backend.menu.service.SSEService;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.http.MediaType;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;
@RestController
@RequestMapping("/api/menu")
public class SSEController {

    private final SSEService sSEService;
    public  SSEController(SSEService sSEService) {
        this.sSEService = sSEService;
    }
    @GetMapping(
        value = "/subscribe",
        produces = MediaType.TEXT_EVENT_STREAM_VALUE
    )
    public SseEmitter subscribe() {
        return sSEService.subscribe();
    }
}