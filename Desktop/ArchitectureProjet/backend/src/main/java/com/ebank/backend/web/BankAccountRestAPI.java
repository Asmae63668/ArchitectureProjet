package com.ebank.backend.web;

import com.ebank.backend.dtos.CreditDTO;
import com.ebank.backend.dtos.TransferRequestDTO;
import com.ebank.backend.entities.AccountOperation;
import com.ebank.backend.entities.BankAccount;
import com.ebank.backend.entities.Customer;
import com.ebank.backend.services.BankAccountService;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@AllArgsConstructor
@CrossOrigin("*") // Autorise React à nous parler plus tard
public class BankAccountRestAPI {

    private BankAccountService bankAccountService;

    // --- CONSULTATION ---

    @GetMapping("/customers")
    public List<Customer> customers() {
        return bankAccountService.listCustomers();
    }

    @GetMapping("/accounts/{accountId}")
    public BankAccount getBankAccount(@PathVariable String accountId) {
        return bankAccountService.getBankAccount(accountId);
    }

    // Historique des opérations d'un compte
    @GetMapping("/accounts/{accountId}/operations")
    public List<AccountOperation> getHistory(@PathVariable String accountId){
        return bankAccountService.getBankAccount(accountId).getAccountOperations();
    }

    // --- OPERATIONS (POST) ---

    @PostMapping("/accounts/debit")
    public CreditDTO debit(@RequestBody CreditDTO creditDTO){
        bankAccountService.debit(creditDTO.getAccountId(), creditDTO.getAmount(), creditDTO.getDescription());
        return creditDTO;
    }

    @PostMapping("/accounts/credit")
    public CreditDTO credit(@RequestBody CreditDTO creditDTO){
        bankAccountService.credit(creditDTO.getAccountId(), creditDTO.getAmount(), creditDTO.getDescription());
        return creditDTO;
    }

    @PostMapping("/accounts/transfer")
    public void transfer(@RequestBody TransferRequestDTO transferRequestDTO){
        bankAccountService.transfer(
                transferRequestDTO.getAccountSource(),
                transferRequestDTO.getAccountDestination(),
                transferRequestDTO.getAmount());
    }
    // Dans BankAccountRestAPI.java

    // Ajouter un client (UC-2)
    @PostMapping("/customers")
    public Customer saveCustomer(@RequestBody Customer customer){
        return bankAccountService.saveCustomer(customer);
    }

    // Ajouter un compte (UC-3)
    // On va faire simple : on reçoit un objet avec solde et ID client
    @PostMapping("/accounts")
    public BankAccount saveBankAccount(@RequestParam double balance, @RequestParam double overDraft, @RequestParam Long customerId){
        return bankAccountService.saveBankAccount(balance, overDraft, customerId);
    }
}