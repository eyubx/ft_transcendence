package com.ordex.backend.account.service;

import java.time.Duration;

import org.springframework.http.ResponseCookie;
import org.springframework.stereotype.Service;

@Service 
public class CookieService {
    
    public static String name(long userId) { return "rt_" + userId; }

    public CookieService() { }

    public ResponseCookie returnCookie(String refreshToken, Duration ttl) {
        return ResponseCookie.from("refreshToken", refreshToken)
            .httpOnly(true).secure(true).maxAge(ttl)
            .sameSite("Lax")
            .build();
    }

    public ResponseCookie create(long userId, String refreshToken, Duration ttl) {
        return ResponseCookie.from(name(userId), refreshToken)
            .httpOnly(true).secure(true).sameSite("Lax")
            .maxAge(ttl)
            .build();
    }

}
