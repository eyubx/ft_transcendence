package com.ordex.backend.common.repository;

import com.ordex.backend.common.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.lang.foreign.Linker.Option;
import java.util.Optional;
import java.util.List;


public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findById(Long id);
    Optional<User> findByUsernameIgnoreCaseOrEmailIgnoreCase(String username, String email);
    Optional<User> findBySetupToken(String setupToken);
}
