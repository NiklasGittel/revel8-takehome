package com.revel8.backend.features.transfers;

import jakarta.validation.constraints.Positive;

public record TransferRequest(@Positive int fromAccountId, @Positive int toAccountId, @Positive long amount) {}
