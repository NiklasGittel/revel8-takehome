package com.revel8.backend.features.accounts;
import com.revel8.backend.common.exceptions.AccountNotFoundException;
import java.util.concurrent.ConcurrentHashMap;
import java.util.Collection;
import java.util.Comparator;

import org.springframework.stereotype.Repository;

import com.revel8.backend.features.accounts.models.Account;

@Repository
public class AccountsRepository {
    private ConcurrentHashMap<Integer, Account> accounts = new ConcurrentHashMap<>();

    public Account getAccount(int id) {
        var account = accounts.get(id);
        if (account == null)
            throw new AccountNotFoundException(id);
        return account;
    }

    public Collection<Account> getAccounts(Integer offset, Integer limit) {
        if (offset != null && offset > accounts.size())
            throw new IllegalArgumentException("Offset cannot be greater than the amount of accounts");

        var accounts = this.accounts.values().stream()
                .sorted(Comparator.comparingInt(Account::getId))
                .skip(offset == null ? 0L : offset);

        return limit == null
                ? accounts.toList()
                : accounts.limit(limit).toList();
    }

    public int countAccounts() {
        return accounts.size();
    }

    public void putAccount(Account account) {
        accounts.put(account.getId(), account);
    }
}
