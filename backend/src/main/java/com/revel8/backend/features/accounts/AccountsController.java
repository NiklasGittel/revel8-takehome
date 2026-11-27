package com.revel8.backend.features.accounts;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.revel8.backend.features.accounts.dtos.CreateAccountResponse;
import com.revel8.backend.features.accounts.dtos.GetAccountResponse;
import com.revel8.backend.features.accounts.dtos.GetAccountsResponse;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Positive;

@RestController
@RequestMapping("/api/v1/accounts")
public class AccountsController {

    private final AccountsService accountsService;

    public AccountsController(AccountsService accountsService) {
        this.accountsService = accountsService;
    }

    @PostMapping
    public ResponseEntity<CreateAccountResponse> createAccount() {
        var account = accountsService.createAccount();
        return ResponseEntity.ok(new CreateAccountResponse(account.getId()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<GetAccountResponse> getAccountById(@PathVariable @Positive int id) {
        var account = accountsService.getAccount(id);

        return ResponseEntity.ok(new GetAccountResponse(account.getId(), account.getBalance()));
    }

    @GetMapping
    public ResponseEntity<GetAccountsResponse> getAccounts(
            @RequestParam(required = false) @Positive Integer offset,
            @RequestParam(required = false) @Positive @Max(200) Integer limit) {
        if (offset == null)
            offset = 0;
        if (limit == null)
            limit = 200;
        var accounts = accountsService.getAccounts(offset, limit);
        return ResponseEntity.ok(new GetAccountsResponse(
                accounts.stream().map(account -> new GetAccountResponse(account.getId(), account.getBalance()))
                        .toArray(GetAccountResponse[]::new),
                offset,
                limit));
    }
}
