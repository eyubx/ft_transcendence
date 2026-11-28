package com.ordex.backend.menu.service;

import java.time.LocalDateTime;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import com.ordex.backend.common.entity.RestaurantTable;
import com.ordex.backend.common.entity.Session;
import com.ordex.backend.common.entity.StaffAccount;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.common.repository.RestaurantTableRepository;
import com.ordex.backend.common.repository.SessionRepository;
import com.ordex.backend.common.repository.StaffAccountRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class SessionService {
        private final SessionRepository sessionRepository;
        private final RestaurantTableRepository restaurantTableRepository;
        private final StaffAccountRepository staffAccountRepository;

        @Transactional 
        public Long dinInSession(Long waiterId, Long tableid) {
                Session newSession = new Session();

                
                StaffAccount waiter = staffAccountRepository.findByUserId(waiterId)
                                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Waiter not found"));
                RestaurantTable table = restaurantTableRepository.findById(tableid)
                                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Table not found"));

                if (sessionRepository.existsByTable_IdAndEndedAtIsNull(tableid))
                        throw new ApiException(HttpStatus.CONFLICT, "Session already exists for this table");
                table.setStatus(true);
                newSession.setTable(table);
                newSession.setStartedAt(LocalDateTime.now());
                newSession.setWaiterStaffAccount(waiter);
                sessionRepository.save(newSession);
                return newSession.getId();
        }

        @Transactional 
        public Long takeAwaySession(Long waiterId) {
                Session newSession = new Session();
                StaffAccount waiter = staffAccountRepository.findByUserId(waiterId)
                                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));

                newSession.setStartedAt(LocalDateTime.now());
                newSession.setWaiterStaffAccount(waiter);
                newSession.setTable(null);
                sessionRepository.save(newSession);
                return newSession.getId();

        }
}
