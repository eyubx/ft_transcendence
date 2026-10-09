package com.ordex.backend.account.service;

import java.time.Duration;

import org.springframework.http.ResponseCookie;
import org.springframework.stereotype.Service;

import com.ordex.backend.common.security.JwtProperties;

@Service 
public class CookieService {
    

    public CookieService() {
    }

    public ResponseCookie returnCookie(String refreshToken, Duration ttl) {
        return ResponseCookie.from("refreshToken", refreshToken)
            .httpOnly(true)
            .secure(true)
            .path("/api/auth")
            .maxAge(ttl)
            .sameSite("Lax")
            .build();
    }
}
