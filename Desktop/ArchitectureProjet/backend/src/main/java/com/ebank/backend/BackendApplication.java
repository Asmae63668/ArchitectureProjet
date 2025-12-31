package com.ebank.backend;

import com.ebank.backend.entities.AppUser;
import com.ebank.backend.entities.Customer;
import com.ebank.backend.repositories.AppUserRepository;
import com.ebank.backend.services.BankAccountService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Date;
import java.util.stream.Stream;

@SpringBootApplication
public class BackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(BackendApplication.class, args);
    }

    // Outil pour crypter les mots de passe (RG_1)
    @Bean
    PasswordEncoder passwordEncoder() {
        return new org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder();
    }

    @Bean
    CommandLineRunner start(BankAccountService bankAccountService,
                            AppUserRepository appUserRepository,
                            PasswordEncoder passwordEncoder) {
        return args -> {
            // 1. Créer des utilisateurs pour la sécurité
            if (appUserRepository.findAll().isEmpty()) {
                // Création d'un Agent (Admin)
                AppUser admin = AppUser.builder()
                        .username("admin")
                        .password(passwordEncoder.encode("1234")) // Mot de passe crypté
                        .role("AGENT_GUICHET")
                        .email("admin@gmail.com")
                        .build();
                appUserRepository.save(admin);

                // Création d'un Client (User)
                AppUser user = AppUser.builder()
                        .username("user")
                        .password(passwordEncoder.encode("1234"))
                        .role("CLIENT")
                        .email("user@gmail.com")
                        .build();
                appUserRepository.save(user);

                System.out.println("Utilisateurs admin/1234 et user/1234 créés !");
            }

            // 2. Créer des Clients bancaires (Métier)
            if (bankAccountService.listCustomers().isEmpty()) {
                Stream.of("Hassan", "Yassine", "Aicha").forEach(name -> {
                    Customer customer = new Customer();
                    customer.setNom(name);
                    customer.setPrenom("Ben " + name);
                    customer.setEmail(name + "@gmail.com");
                    customer.setIdentityNumber("CIN-" + name);
                    customer.setDateNaissance(new Date());
                    bankAccountService.saveCustomer(customer);
                });

                bankAccountService.listCustomers().forEach(cust -> {
                    try {
                        bankAccountService.saveBankAccount(10000, 0, cust.getId());
                    } catch (Exception e) {
                        e.printStackTrace();
                    }
                });
            }
        };
    }
}