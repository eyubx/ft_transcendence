package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.User;
import com.ordex.backend.common.enums.UserRole;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;


public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findById(Long id);
    Optional<User> findByUsernameIgnoreCaseOrEmailIgnoreCase(String username, String email);
    Optional<User> findBySetupToken(String setupToken);

    @Transactional(readOnly = true)
    @Query("select staff.role from User u join u.staffAccount staff where u.id = :userId")
    Optional<UserRole> findRoleByUserId(@Param("userId") long userId);
}
