package com.ebank.backend.services;

import com.ebank.backend.entities.*;
import com.ebank.backend.enums.AccountStatus;
import com.ebank.backend.enums.OperationType;
import com.ebank.backend.repositories.*;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.UUID;

@Service // Indique à Spring que c'est une classe métier
@Transactional // Toutes les méthodes sont transactionnelles (si ça plante, ça annule tout)
@AllArgsConstructor // Injection des dépendances automatique (IOC)
public class BankAccountServiceImpl implements BankAccountService {

    private CustomerRepository customerRepository;
    private BankAccountRepository bankAccountRepository;
    private AccountOperationRepository accountOperationRepository;

    @Override
    public Customer saveCustomer(Customer customer) {
        System.out.println("Ajout du client : " + customer.getNom());
        return customerRepository.save(customer);
    }

    @Override
    public BankAccount saveBankAccount(double initialBalance, double overDraft, Long customerId) {
        Customer customer = customerRepository.findById(customerId).orElse(null);
        if(customer == null) throw new RuntimeException("Client introuvable !");

        BankAccount bankAccount = new BankAccount();
        bankAccount.setId(UUID.randomUUID().toString()); // Génère un ID unique bizarre (ex: 3a54-b6...)
        bankAccount.setCreatedAt(new Date());
        bankAccount.setBalance(initialBalance);
        bankAccount.setStatus(AccountStatus.CREATED); // Statut par défaut
        bankAccount.setCustomer(customer);

        return bankAccountRepository.save(bankAccount);
    }

    @Override
    public List<Customer> listCustomers() {
        return customerRepository.findAll();
    }

    @Override
    public BankAccount getBankAccount(String accountId) {
        return bankAccountRepository.findById(accountId)
                .orElseThrow(() -> new RuntimeException("Compte introuvable"));
    }

    @Override
    public void debit(String accountId, double amount, String description) {
        BankAccount bankAccount = getBankAccount(accountId);
        if(bankAccount.getBalance() < amount) throw new RuntimeException("Solde insuffisant"); // RG_12

        AccountOperation op = new AccountOperation();
        op.setType(OperationType.DEBIT);
        op.setAmount(amount);
        op.setDescription(description);
        op.setOperationDate(new Date());
        op.setBankAccount(bankAccount);
        accountOperationRepository.save(op);

        bankAccount.setBalance(bankAccount.getBalance() - amount); // RG_13
        bankAccountRepository.save(bankAccount);
    }

    @Override
    public void credit(String accountId, double amount, String description) {
        BankAccount bankAccount = getBankAccount(accountId);

        AccountOperation op = new AccountOperation();
        op.setType(OperationType.CREDIT);
        op.setAmount(amount);
        op.setDescription(description);
        op.setOperationDate(new Date());
        op.setBankAccount(bankAccount);
        accountOperationRepository.save(op);

        bankAccount.setBalance(bankAccount.getBalance() + amount);
        bankAccountRepository.save(bankAccount);
    }

    @Override
    public void transfer(String accountIdSource, String accountIdDestination, double amount) {
        debit(accountIdSource, amount, "Transfert vers " + accountIdDestination);
        credit(accountIdDestination, amount, "Transfert depuis " + accountIdSource);
    }
}