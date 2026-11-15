package com.ordex.backend.account.dto.friend;

public record FriendResponse(Long id, String firstName, String lastName, String username, String avatar, Status status) {
    public enum Status { NONE, SENT, RECEIVED, ACCEPTED }
}
