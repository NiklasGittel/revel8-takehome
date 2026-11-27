package com.revel8.backend.features.accounts.models;

import java.util.List;

public record AccountsPage(List<Account> accounts, int total) {
}
