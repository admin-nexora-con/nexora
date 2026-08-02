package com.internhub.core.repository;

import com.internhub.core.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    Optional<User> findByMobileNumber(String mobileNumber);
    java.util.List<User> findByRole(com.internhub.core.entity.Role role);
    long countByRole(com.internhub.core.entity.Role role);
}
