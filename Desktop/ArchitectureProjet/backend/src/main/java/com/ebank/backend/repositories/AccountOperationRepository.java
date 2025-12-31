package com.ebank.backend.repositories;

import com.ebank.backend.entities.AccountOperation;
import org.springframework.data.jpa.repository.JpaRepository;

// L'erreur vient du fait qu'il manquait "extends JpaRepository<...>"
public interface AccountOperationRepository extends JpaRepository<AccountOperation, Long> {
}