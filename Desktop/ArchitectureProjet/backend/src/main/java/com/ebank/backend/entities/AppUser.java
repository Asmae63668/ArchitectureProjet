package com.ebank.backend.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class AppUser {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true) // Le nom d'utilisateur doit être unique
    private String username;

    private String password; // Sera stocké crypté

    private String email;

    // On simplifie : Le rôle est juste un String ici ("CLIENT" ou "AGENT_GUICHET")
    // Le PDF ne demande pas forcément une table Role séparée complexe.
    private String role;
}