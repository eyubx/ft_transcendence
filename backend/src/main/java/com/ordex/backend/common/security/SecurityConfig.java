package com.ordex.backend.common.security;

import java.io.IOException;

import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.authorization.AuthorizationDecision;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.security.web.servlet.util.matcher.PathPatternRequestMatcher;
import org.springframework.security.web.util.matcher.AndRequestMatcher;
import org.springframework.security.web.util.matcher.DispatcherTypeRequestMatcher;

import com.ordex.backend.account.service.JwtService;
import com.ordex.backend.common.repository.UserRepository;

import jakarta.servlet.DispatcherType;
import jakarta.servlet.http.HttpServletResponse;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
@EnableConfigurationProperties(JwtProperties.class)
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http, JwtService jwtService, UserRepository userRepository) throws Exception {
        return http
            .cors(Customizer.withDefaults())
            .csrf(AbstractHttpConfigurer::disable)
                .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers(HttpMethod.POST, "/api/auth/signup").permitAll()
                        .requestMatchers("/api/auth/login", "/api/auth/refresh",
                                "/api/auth/logout", "/api/auth/switch",
                                "/api/auth/onboarding/verify","/api/auth/onboarding/complete",
                                "/api/health",
                                "/error", "/uploads/avatars/**", "/uploads/products/**" )
                        .permitAll()
                        // .anyRequest().permitAll()
                .requestMatchers("/swagger-ui/**", "/api-docs/**").permitAll()
                .requestMatchers("/api/auth/unlock").authenticated()
                .requestMatchers(new AndRequestMatcher(
                    new DispatcherTypeRequestMatcher(DispatcherType.ASYNC),
                    PathPatternRequestMatcher.withDefaults().matcher(HttpMethod.POST, "/api/ai/chat")
                )).permitAll()
                .anyRequest().access((authentication, context) -> new AuthorizationDecision(
                        authentication.get().isAuthenticated()
                                && authentication.get().getPrincipal() instanceof Long userId
                                && userRepository.findById(userId)
                                        .map(user -> !user.isPinLocked()).orElse(false)))
                )
                .exceptionHandling(e -> e
                        .authenticationEntryPoint((req, res, ex) -> {
                            boolean expiredToken = req.getAttribute(JwtAuthenticationFilter.TOKEN_EXPIRED) != null;
                            writeError(res, 401, expiredToken ? "TOKEN_EXPIRED" : "UNAUTHORIZED");
                        })
                        .accessDeniedHandler((req, res, ex) -> writeError(res, 403, "FORBIDDEN")))
                .addFilterBefore(new JwtAuthenticationFilter(jwtService, userRepository),
                        UsernamePasswordAuthenticationFilter.class)
                .build();

    }

    @Bean
    PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    private static void writeError(HttpServletResponse res, int status, String code) throws IOException {
        res.setStatus(status);
        res.setContentType("application/json");
        res.getWriter().write("{\"error\": \"" + code + "\"}");
    }
}
