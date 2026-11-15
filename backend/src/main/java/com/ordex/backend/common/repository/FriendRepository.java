package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.Friend;
import com.ordex.backend.common.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface FriendRepository extends JpaRepository<Friend, Long> {

    @Query("SELECT f FROM Friend f WHERE f.requester.id = :userId OR f.recipient.id = :userId")
    List<Friend> findByUserId(@Param("userId") Long userId);

    @Query("""
            SELECT f FROM Friend f
            WHERE (f.requester.id = :userId AND f.recipient.id = :otherId)
               OR (f.requester.id = :otherId AND f.recipient.id = :userId)
            """)
    Optional<Friend> findBetween(@Param("userId") Long userId, @Param("otherId") Long otherId);

    @Query("""
            SELECT u FROM User u
            JOIN FETCH u.staffAccount s
            JOIN FETCH s.userProfile
            WHERE u.id <> :userId AND s.enabled = true AND u.password IS NOT NULL
            ORDER BY u.username
            """)
    List<User> findPeople(@Param("userId") Long userId);
}
