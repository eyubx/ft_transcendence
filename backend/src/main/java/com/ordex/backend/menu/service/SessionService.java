package com.ordex.backend.menu.service;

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

    public void createSession(Long tableid) {
        Session newSession = new Session();
        // i have to ask dazia about  the start and the end time 
        User waiter = userRepository.findById(1L).orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
        RestaurantTable table = restaurantTableRepository.findById(tableid).orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "table not found"));
        
        table.setStatus(true);
        newSession.setWaiter(waiter);
        newSession.setTable(table);

        sessionRepository.save(newSession);
        
    }
}
