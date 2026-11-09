package com.ordex.backend.account.api;

import com.ordex.backend.account.dto.admin.CreateUserRequest;
import com.ordex.backend.account.service.JwtService;
import com.ordex.backend.account.service.UserService;
import com.ordex.backend.common.repository.UserRepository;

import io.swagger.v3.oas.annotations.tags.Tag;

import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;



@RestController
@RequestMapping("/api/manager/users")
@Tag(name = "User Controller", description = "operations related to the User")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/")
    public ResponseEntity<String> getAccounts() {
        System.out.println("TestTestTest");
        // System.out.println(jwtService.getSecret().length());
        return ResponseEntity.ok(null);
    }

    @PostMapping("/create")
    public ResponseEntity<?> createAccount(@RequestBody @Valid CreateUserRequest createUserRequest) {
        String tokenSent = userService.createUser(createUserRequest);
        return ResponseEntity.ok("that url should actually sent by email, but here is it to test: " + "http://localhost:5173/accounts/onboarding?token=" + tokenSent);
    }

    @PostMapping("/{userId}/refresh-onboarding")
    public ResponseEntity<?> refreshOnboarding(@PathVariable Long userId) {
        userService.onboardAccount(userId);
        return ResponseEntity.noContent().build();
    }
    
}
