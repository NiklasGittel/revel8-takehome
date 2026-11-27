package com.revel8.backend.common.exceptions;

public class AccountNotFoundException extends RuntimeException {
    public AccountNotFoundException(int accountId) {
        super("Account not found: " + accountId);
    }
}
