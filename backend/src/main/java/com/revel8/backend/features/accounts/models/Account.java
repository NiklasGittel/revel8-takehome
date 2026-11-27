package com.revel8.backend.features.accounts.models;

import com.revel8.backend.common.exceptions.InsufficientFundsException;
import com.revel8.backend.common.exceptions.AccountNotFoundException;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;
import java.util.concurrent.locks.Lock;
import java.util.concurrent.locks.ReentrantLock;

public class Account {
    // Assumption: Int is big enough for the number of accounts we're having
    private static AtomicInteger nextId = new AtomicInteger(1);
    private static final int LOCK_TIMEOUT_IN_MS = 2000;

    private final Lock lock = new ReentrantLock();
    private final AtomicLong balance;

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

    public <T> T executeWithLock(java.util.concurrent.Callable<T> action) {
        try {
            if (lock.tryLock(LOCK_TIMEOUT_IN_MS, TimeUnit.MILLISECONDS)) {
                try {
                    return action.call();
                } finally {
                    lock.unlock();
                }
            } else {
                throw new RuntimeException("Could not acquire lock within timeout");
            }
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new RuntimeException("Thread interrupted while trying to acquire lock", e);
        } catch (InsufficientFundsException | IllegalArgumentException | AccountNotFoundException e) {
            throw e;
        } catch (Exception e) {
            throw new RuntimeException("Exception during transaction", e);
        }
    }

    
    public void checkCanWithdraw(long amount) {
        if (amount <= 0)
            throw new IllegalArgumentException("Withdraw amount must be positive");

        if (balance.get() < amount)
            throw new InsufficientFundsException();
    }

    public void checkCanDeposit(long amount) {
        if (amount <= 0)
            throw new IllegalArgumentException("Deposit amount must be positive");

        if (balance.get() > Long.MAX_VALUE - amount)
            throw new IllegalArgumentException("Deposit would exceed the maximum balance");
    }

    public long deposit(long amount) {
        return executeWithLock(() -> {
            checkCanDeposit(amount);
            return balance.addAndGet(amount);
        });
    }

    public long withdraw(long amount) {
        return executeWithLock(() -> {
            checkCanWithdraw(amount);
            return balance.addAndGet(-amount);
        });
    }
}
