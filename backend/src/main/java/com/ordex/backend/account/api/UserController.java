package com.ordex.backend.account.api;

import com.ordex.backend.account.dto.admin.ApproveUserRequest;
import com.ordex.backend.account.dto.admin.CreateUserRequest;
import com.ordex.backend.account.dto.admin.ManagedUserResponse;
import com.ordex.backend.common.enums.UserRole;
import com.ordex.backend.account.service.UserService;
import java.util.List;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;

import io.swagger.v3.oas.annotations.tags.Tag;

import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;



@RestController
@PreAuthorize("hasAuthority('MANAGER')")
@RequestMapping("/api/manager/users")
@Tag(name = "User Controller", description = "operations related to the User")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping({"", "/"})
    public List<ManagedUserResponse> getAccounts() {
        return userService.getAccounts();
    }

    @GetMapping("/roles")
    public UserRole[] getRoles() {
        return UserRole.values();
    }

    @GetMapping("/{userId}")
    public ManagedUserResponse getAccount(@PathVariable Long userId) {
        return userService.getAccount(userId);
    }

    @PutMapping("/{userId}")
    public ManagedUserResponse updateAccount(@PathVariable Long userId,
            @RequestBody @Valid CreateUserRequest request, @AuthenticationPrincipal Long actorId) {
        return userService.updateAccount(userId, request, actorId);
    }

    @DeleteMapping("/{userId}")
    public ResponseEntity<Void> deleteAccount(@PathVariable Long userId, @AuthenticationPrincipal Long actorId) {
        userService.deleteAccount(userId, actorId);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/create")
    public ResponseEntity<?> createAccount(@RequestBody @Valid CreateUserRequest createUserRequest) {
        userService.createUser(createUserRequest);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{userId}/approve")
    public ManagedUserResponse approveAccount(@PathVariable Long userId,
            @Valid @RequestBody ApproveUserRequest request) {
        return userService.approveAccount(userId, request.role());
    }

    @PostMapping("/{userId}/refresh-onboarding")
    public ResponseEntity<?> refreshOnboarding(@PathVariable Long userId) {
        userService.onboardAccount(userId);
        return ResponseEntity.noContent().build();
    }
    
}
