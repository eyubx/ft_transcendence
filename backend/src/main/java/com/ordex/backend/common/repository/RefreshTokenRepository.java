package com.ordex.backend.common.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.ordex.backend.common.entity.RefreshToken;

import java.util.Optional;


public interface RefreshTokenRepository extends JpaRepository<RefreshToken, Long> {

    Optional<RefreshToken> findByToken(String tokenHash);

}
