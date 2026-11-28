package com.ordex.backend.menu.service;

import java.time.LocalDateTime;
import java.util.UUID;

import com.ordex.backend.common.entity.RestaurantTable;
import com.ordex.backend.common.entity.Session;
import com.ordex.backend.common.entity.StaffAccount;
import com.ordex.backend.common.entity.User;
import com.ordex.backend.common.enums.UserRole;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.common.repository.SessionRepository;

import jakarta.persistence.EntityManager;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertThrows;

@SpringBootTest
@Transactional
class SessionServiceIntegrationTest {

    @Autowired
    private SessionService sessionService;

    @Autowired
    private SessionRepository sessionRepository;

    @Autowired
    private EntityManager entityManager;

    private StaffAccount waiter;
    private User user;
    private RestaurantTable table;

    @BeforeEach
    void createFixtures() {
        waiter = new StaffAccount();
        waiter.setRole(UserRole.WAITER);
        entityManager.persist(waiter);

        String identifier = UUID.randomUUID().toString();
        user = new User();
        user.setUsername("session-test-" + identifier);
        user.setEmail(identifier + "@example.test");
        user.setStaffAccount(waiter);
        entityManager.persist(user);

        table = RestaurantTable.builder().name("Session regression").build();
        entityManager.persist(table);
        entityManager.flush();
    }

    @Test
    void createsSessionWhenTableHasNoPreviousSessions() {
        Long sessionId = sessionService.dinInSession(user.getId(), table.getId());
        entityManager.flush();

        Session session = sessionRepository.findById(sessionId).orElseThrow();
        assertThat(session.getTable().getId()).isEqualTo(table.getId());
        assertThat(session.getWaiterStaffAccount().getId()).isEqualTo(waiter.getId());
        assertThat(session.getEndedAt()).isNull();
        assertThat(table.getStatus()).isTrue();
    }

    @Test
    void rejectsAnExistingActiveSessionWithConflict() {
        persistSession(false);

        ApiException exception = assertThrows(ApiException.class,
                () -> sessionService.dinInSession(user.getId(), table.getId()));

        assertThat(exception.getStatus()).isEqualTo(HttpStatus.CONFLICT);
        assertThat(exception.getCode()).isEqualTo("Session already exists for this table");
    }

    @Test
    void createsSessionWhenPreviousSessionHasEnded() {
        Session previous = persistSession(true);

        Long sessionId = sessionService.dinInSession(user.getId(), table.getId());
        entityManager.flush();

        assertThat(sessionId).isNotEqualTo(previous.getId());
        assertThat(sessionRepository.findByTable_IdAndEndedAtIsNull(table.getId()))
                .hasValueSatisfying(session -> assertThat(session.getId()).isEqualTo(sessionId));
    }

    @Test
    void rejectsActiveSessionEvenWhenTableAlsoHasHistoricalSessions() {
        persistSession(true);
        persistSession(false);

        ApiException exception = assertThrows(ApiException.class,
                () -> sessionService.dinInSession(user.getId(), table.getId()));

        assertThat(exception.getStatus()).isEqualTo(HttpStatus.CONFLICT);
    }

    private Session persistSession(boolean ended) {
        Session session = Session.builder()
                .table(table)
                .waiterStaffAccount(waiter)
                .startedAt(LocalDateTime.now().minusHours(1))
                .endedAt(ended ? LocalDateTime.now().minusMinutes(1) : null)
                .build();
        entityManager.persist(session);
        entityManager.flush();
        return session;
    }
}

