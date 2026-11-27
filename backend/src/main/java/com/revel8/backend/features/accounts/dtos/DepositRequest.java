package com.revel8.backend.features.accounts.dtos;

import jakarta.validation.constraints.Positive;

public record DepositRequest(@Positive long amount) {}
