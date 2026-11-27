package com.revel8.backend.features.accounts;

import java.util.Collection;

import org.springframework.stereotype.Service;

import com.revel8.backend.features.accounts.models.Account;

@Service
public class AccountsService {
    private final AccountsRepository accountsRepository;

    public AccountsService(AccountsRepository accountsRepository) {
        this.accountsRepository = accountsRepository;
    }

    public Account createAccount() {
        var account = new Account();
        accountsRepository.putAccount(account);
        return account;
    }

    // In this case just sample pass through but in a real world application this
    // would probably do some caching etc.
    public Account getAccount(int id) {
        return accountsRepository.getAccount(id);
    }

    public Collection<Account> getAccounts(Integer offset, Integer limit) {
        return accountsRepository.getAccounts(offset, limit);
    }

    public int countAccounts() {
        return accountsRepository.countAccounts();
    }
}
