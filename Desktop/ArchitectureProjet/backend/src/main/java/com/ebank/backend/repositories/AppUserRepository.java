package com.ebank.backend.repositories;

import com.ebank.backend.entities.AppUser;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AppUserRepository extends JpaRepository<AppUser, Long> {
    AppUser findByUsername(String username); // Pour chercher un user par son login
}