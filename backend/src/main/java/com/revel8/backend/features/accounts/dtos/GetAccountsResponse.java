package com.revel8.backend.features.accounts.dtos;

public record GetAccountsResponse(GetAccountResponse[] accounts, int offset, int limit, int total) {
}
