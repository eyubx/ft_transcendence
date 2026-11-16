package com.ordex.backend.menu.service;

import java.time.LocalDateTime;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import com.ordex.backend.common.entity.RestaurantTable;
import com.ordex.backend.common.entity.Session;
import com.ordex.backend.common.entity.User;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.common.repository.RestaurantTableRepository;
import com.ordex.backend.common.repository.SessionRepository;
import com.ordex.backend.common.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class SessionService {
        private final SessionRepository sessionRepository;
        private final RestaurantTableRepository restaurantTableRepository;
        private final UserRepository userRepository;

        public Long dinInSession(Long tableid) {
                Session newSession = new Session();

                User waiter = userRepository.findById(1L)
                                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
                RestaurantTable table = restaurantTableRepository.findById(tableid)
                                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Table not found"));

                newSession.setStartedAt(LocalDateTime.now());
                table.setStatus(true);
                newSession.setWaiter(waiter);
                newSession.setTable(table);
                sessionRepository.save(newSession);
                return newSession.getId();
        }

        public Long takeAwaySession() {
                Session newSession = new Session();
                User waiter = userRepository.findById(1L)
                                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));

                newSession.setWaiter(waiter);
                newSession.setTable(null);
                sessionRepository.save(newSession);
                return newSession.getId();

        }

        public void deleteSession(Long tableid) {
                RestaurantTable table = restaurantTableRepository.findById(tableid)
                                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Table not found"));
                table.setStatus(false);
                table.setNeedAttention(true);
                table.setNeedAttention(true);
                Session session = sessionRepository.findByTable(table)
                                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Session not found"));
                sessionRepository.delete(session);
        }
}
