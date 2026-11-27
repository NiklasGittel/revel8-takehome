package com.revel8.backend.features.accounts;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.revel8.backend.features.accounts.dtos.CreateAccountResponse;
import com.revel8.backend.features.accounts.dtos.GetAccountResponse;
import com.revel8.backend.features.accounts.dtos.GetAccountsResponse;
import com.revel8.backend.features.accounts.dtos.WithdrawRequest;
import com.revel8.backend.features.accounts.dtos.WithdrawResponse;
import com.revel8.backend.features.accounts.dtos.DepositRequest;
import com.revel8.backend.features.accounts.dtos.DepositResponse;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;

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
            @RequestParam(required = false) @PositiveOrZero Integer offset,
            @RequestParam(required = false) @Positive @Max(200) Integer limit) {
        if (offset == null)
            offset = 0;
        if (limit == null)
            limit = 200;
        var page = accountsService.getAccounts(offset, limit);
        return ResponseEntity.ok(new GetAccountsResponse(
                page.accounts().stream()
                        .map(account -> new GetAccountResponse(account.getId(), account.getBalance()))
                        .toArray(GetAccountResponse[]::new),
                offset,
                limit,
                page.total()));
    }

    // Endpoints are not strictly RESTful, but follow the pattern of POST for
    // actions like deposit and withdraw
    @PostMapping("/{id}/deposit")
    public ResponseEntity<DepositResponse> deposit(@PathVariable @Positive int id,
            @Valid @RequestBody DepositRequest req) {
        var account = accountsService.getAccount(id);
        var newBalance = account.deposit(req.amount());
        return ResponseEntity.ok(new DepositResponse(account.getId(), newBalance));
    }

    @PostMapping("/{id}/withdraw")
    public ResponseEntity<WithdrawResponse> withdraw(@PathVariable @Positive int id,
            @Valid @RequestBody WithdrawRequest req) {
        var account = accountsService.getAccount(id);
        var newBalance = account.withdraw(req.amount());
        return ResponseEntity.ok(new WithdrawResponse(account.getId(), newBalance));
    }
}
