package com.ebank.backend.repositories;

import com.ebank.backend.entities.BankAccount;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BankAccountRepository extends JpaRepository<BankAccount, String> {
    // String car l'ID du compte est un String (RIB)
}