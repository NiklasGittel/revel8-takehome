package com.revel8.backend.features.transfers;

import java.time.Instant;
import java.util.concurrent.atomic.AtomicLong;

public final class TransferRecord {
    private static final AtomicLong nextId = new AtomicLong(1);

    public final long id;
    public final Instant timestampUTC;
    public final int fromAccountId;
    public final int toAccountId;
    public final long amount;

    public TransferRecord(int fromAccountId, int toAccountId, long amount) {        
        if (fromAccountId < 1)
            throw new IllegalArgumentException("Invalid from account ID");

        if (toAccountId < 1)
            throw new IllegalArgumentException("Invalid to account ID");

        if (amount <= 0)
            throw new IllegalArgumentException("Transfer amount must be positive");
        
        this.id = nextId.getAndIncrement();
        this.timestampUTC = Instant.now();
        this.fromAccountId = fromAccountId;
        this.toAccountId = toAccountId;
        this.amount = amount;
    }
}