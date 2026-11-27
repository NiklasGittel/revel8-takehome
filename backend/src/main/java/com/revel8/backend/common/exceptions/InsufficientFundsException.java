package com.revel8.backend.common.exceptions;

public class InsufficientFundsException extends RuntimeException {
    public InsufficientFundsException() {
        super("The account has insufficient funds to perform the desired action.");
    }
}
