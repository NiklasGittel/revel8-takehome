export interface Account {
  id: number;
  balance: number;
}

export interface AccountsPage {
  accounts: Account[];
  offset: number;
  limit: number;
  total: number;
}
