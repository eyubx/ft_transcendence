package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.User;
import com.ordex.backend.common.enums.UserRole;
import org.springframework.data.jpa.repository.JpaRepository;

import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.jpa.repository.EntityGraph;

import java.util.List;
import java.util.Optional;


public interface UserRepository extends JpaRepository<User, Long> {
    boolean existsByUsernameIgnoreCaseAndIdNot(String username, Long id);
    boolean existsByEmailIgnoreCaseAndIdNot(String email, Long id);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select u from User u where u.id = :id")
    Optional<User> findByIdForUpdate(@Param("id") Long id);
    @EntityGraph(attributePaths = "staffAccount")
    Optional<User> findById(Long id);
    
    Optional<User> findByUsernameIgnoreCaseOrEmailIgnoreCase(String username, String email);

    Optional<User> findBySetupToken(String setupToken);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select u from User u where u.setupToken = :token")
    Optional<User> findBySetupTokenForUpdate(@Param("token") String token);

    @Query(value = """
            SELECT u.*
            FROM users u
            JOIN staff_accounts s ON s.id = u.staff_account_id
            JOIN user_profiles p ON p.staff_account_id = s.id
            WHERE s.enabled = true
              AND u.password IS NOT NULL
              AND (LOWER(u.username) LIKE :pattern ESCAPE '!'
                   OR LOWER(p.first_name) LIKE :pattern ESCAPE '!'
                   OR LOWER(p.last_name) LIKE :pattern ESCAPE '!')
            ORDER BY u.username
            LIMIT 10
            """, nativeQuery = true)
    List<User> searchPeople(@Param("pattern") String pattern);

    @Transactional(readOnly = true)
    @Query("select staff.role from User u join u.staffAccount staff where u.id = :userId")
    Optional<UserRole> findRoleByUserId(@Param("userId") long userId);
}
