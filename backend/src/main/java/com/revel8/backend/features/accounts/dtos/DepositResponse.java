package com.revel8.backend.features.accounts.dtos;

import jakarta.validation.constraints.Positive;

public record DepositResponse(int accountId, @Positive long balance) {}
