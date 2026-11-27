package com.revel8.backend.features.transfers;

import org.springframework.stereotype.Service;

import com.revel8.backend.common.exceptions.AccountNotFoundException;
import com.revel8.backend.features.accounts.AccountsService;
import com.revel8.backend.features.accounts.models.Account;

@Service
public class TransferService {
    private final AccountsService accountsService;
    private final TransferRepository transferRepository;

    public TransferService(AccountsService accountsService, TransferRepository transferRepository) {
        this.accountsService = accountsService;
        this.transferRepository = transferRepository;
    }

    public void executeTransfer(int fromAccountId, int toAccountId, long amount) {
        if (fromAccountId == toAccountId) {
            throw new IllegalArgumentException("Cannot transfer to the same account");
        }
        if (amount <= 0) {
            throw new IllegalArgumentException("Amount must be positive");
        }

        Account from;
        Account to;
        try {
            from = accountsService.getAccount(fromAccountId);
            to = accountsService.getAccount(toAccountId);
        } catch (AccountNotFoundException ex) {
            throw new IllegalArgumentException("Invalid transfer account: " + ex.getMessage(), ex);
        }

        // Lock in consistent order to avoid deadlocks
        var firstToLock = fromAccountId < toAccountId ? from : to;
        var secondToLock = fromAccountId < toAccountId ? to : from;

        firstToLock.executeWithLock(() -> {
            secondToLock.executeWithLock(() -> {
                
                from.checkCanWithdraw(amount);
                to.checkCanDeposit(amount);
                var transferRecord = new TransferRecord(fromAccountId, toAccountId, amount);

                from.withdraw(amount);
                try {
                    to.deposit(amount);
                    transferRepository.addTransfer(transferRecord);
                } catch (Exception e) {
                    from.deposit(amount); // rollback
                    throw e;
                }
                return null;
            });
            return null;
        });
    }
}
