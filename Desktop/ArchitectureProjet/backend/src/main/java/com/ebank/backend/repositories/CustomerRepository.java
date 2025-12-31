package com.ebank.backend.repositories;

import com.ebank.backend.entities.Customer;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CustomerRepository extends JpaRepository<Customer, Long> {
    // Spring crée tout seul les méthodes save, findById, delete...
}