package com.revel8.backend.features.accounts;
import com.revel8.backend.common.exceptions.AccountNotFoundException;
import java.util.concurrent.ConcurrentHashMap;
import java.util.ArrayList;
import java.util.Comparator;

import org.springframework.stereotype.Repository;

import com.revel8.backend.features.accounts.models.Account;
import com.revel8.backend.features.accounts.models.AccountsPage;

@Repository
public class AccountsRepository {
    private ConcurrentHashMap<Integer, Account> accounts = new ConcurrentHashMap<>();

    public Account getAccount(int id) {
        var account = accounts.get(id);
        if (account == null)
            throw new AccountNotFoundException(id);
        return account;
    }

    public AccountsPage getAccounts(Integer offset, Integer limit) {
        var snapshot = new ArrayList<>(this.accounts.values());
        snapshot.sort(Comparator.comparingInt(Account::getId));

        var page = snapshot.stream()
                .skip(offset == null ? 0L : offset);

        return new AccountsPage(
                limit == null ? page.toList() : page.limit(limit).toList(),
                snapshot.size());
    }

    public void putAccount(Account account) {
        accounts.put(account.getId(), account);
    }
}
