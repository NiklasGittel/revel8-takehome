package com.revel8.backend.features.transfers;

import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.stereotype.Repository;

@Repository
public class TransferRepository {
    private static final int TRANSACTIONS_TO_STORE = 100;

    private final Map<Integer, ArrayDeque<TransferRecord>> transactions = new ConcurrentHashMap<>();

    public void addTransfer(TransferRecord transferRecord) {
        transactions.compute(transferRecord.fromAccountId, (key, deque) -> {
            if (deque == null) {
                deque = new ArrayDeque<>(TRANSACTIONS_TO_STORE);
            }
            deque.addFirst(transferRecord);
            if (deque.size() > TRANSACTIONS_TO_STORE) {
                deque.removeLast(); 
            }
            return deque;
        });
    }

    public List<TransferRecord> getTransactions(int accountId) {
        ArrayDeque<TransferRecord> deque = transactions.get(accountId);
        return deque != null ? new ArrayList<>(deque) : Collections.emptyList();
    }
}