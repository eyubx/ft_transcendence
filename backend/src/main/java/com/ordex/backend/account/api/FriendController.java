package com.ordex.backend.account.api;

import com.ordex.backend.account.dto.friend.FriendResponse;
import com.ordex.backend.account.service.FriendService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/friends")
public class FriendController {

    private final FriendService friendService;

    public FriendController(FriendService friendService) {
        this.friendService = friendService;
    }

    @GetMapping
    public ResponseEntity<List<FriendResponse>> getPeople(@AuthenticationPrincipal Long userId) {
        return ResponseEntity.ok(friendService.getPeople(userId));
    }

    @PostMapping("/{otherId}")
    public ResponseEntity<Void> request(@AuthenticationPrincipal Long userId, @PathVariable Long otherId) {
        friendService.request(userId, otherId);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{otherId}")
    public ResponseEntity<Void> accept(@AuthenticationPrincipal Long userId, @PathVariable Long otherId) {
        friendService.accept(userId, otherId);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{otherId}")
    public ResponseEntity<Void> remove(@AuthenticationPrincipal Long userId, @PathVariable Long otherId) {
        friendService.remove(userId, otherId);
        return ResponseEntity.noContent().build();
    }
}
