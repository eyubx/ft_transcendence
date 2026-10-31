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
            .httpOnly(true).secure(true).path("/api/auth").maxAge(ttl)
            .sameSite("Strict")
            .build();
    }

    public ResponseCookie create(long userId, String refreshToken, Duration ttl) {
        return ResponseCookie.from(name(userId), refreshToken)
            .httpOnly(true).secure(true).sameSite("Strict")
            .path("/api/auth").maxAge(ttl)
            .build();
    }

}
