package com.revel8.backend.features.accounts.models;

import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;

public class Account {
    // Assumption: Int is big enough for the number of accounts we're having
    private static AtomicInteger nextId = new AtomicInteger(1);
    private AtomicLong balance;


    private final int id;

    public Account() {
        this.id = nextId.getAndIncrement();
        this.balance = new AtomicLong(0);
    }

    public int getId() {
        return id;
    }

    public long getBalance() {
        return balance.get();
    }
}
