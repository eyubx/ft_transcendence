package com.ordex.backend.ai.service;

import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.common.repository.SessionRepository;
import com.ordex.backend.common.repository.StaffAccountRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ChatSessionService {

    private final SessionRepository sessionRepository;
    private final StaffAccountRepository staffAccountRepository;

    @Transactional(readOnly = true)
    public OpenSession requireOpenSession(long userId, long selector) {
        if (selector <= 0) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "INVALID_TABLE_SESSION_ID");
        }
        var account = staffAccountRepository.findByUserId(userId)
                .orElseThrow(() -> new ApiException(HttpStatus.FORBIDDEN, "FORBIDDEN"));
        var session = sessionRepository.findById(selector)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "TABLE_SESSION_NOT_FOUND"));

        long waiterStaffAccountId = session.getWaiterStaffAccount().getId();
        if (account.getId() != waiterStaffAccountId) {
            throw new ApiException(HttpStatus.FORBIDDEN, "FORBIDDEN");
        }
        if (session.getEndedAt() != null) {
            throw new ApiException(HttpStatus.CONFLICT, "TABLE_SESSION_NOT_OPEN");
        }
        return new OpenSession(session.getId(), waiterStaffAccountId);
    }

    public record OpenSession(long sessionId, long waiterStaffAccountId) {}
}
