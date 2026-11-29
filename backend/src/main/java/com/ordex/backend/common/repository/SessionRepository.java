package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.RestaurantTable;
import com.ordex.backend.common.entity.Session;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface SessionRepository extends JpaRepository<Session, Long> {
    Optional<Session> findByTable_IdAndEndedAtIsNull(long tableId);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("""
                select sess from Session sess
                where sess.id in :sessionId
            """)
    Optional<Session> findBySessionIdForUpdate(@Param("sessionId") long sessionId);

    Optional<Session> findByTable(RestaurantTable restaurantTable);

    boolean existsByTable_IdAndEndedAtIsNull(long tableId);
}
