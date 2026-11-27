# Fast & Reckless Bank

## Assumptions 

- **`long` precision with all balances stored in cents is sufficient.** Nothing
  in the system uses `double` for money. The Fast & Reckless Bank would most
  likely not get a license for something like high frequency trading (which
  might require partial amounts), and an ultra high net worth individual with a
  balance larger than 92,233,720,368,547,758.07 € would also most likely not
  open their account with the bank. A deposit that would exceed that ceiling is
  rejected rather than allowed to overflow.
- **No overdrafts or credit.** A balance cannot go below zero; a withdrawal or
  transfer that would breach that is rejected with `422`.
- **Account ids are `int` and assigned by an in-process counter.** This assumes
  fewer than ~2.1 billion accounts over the process lifetime.
- **Accounts are never closed or deleted**
- **Single instance.** Id generation and locking are in-process.
  Horizontal scaling would need different approaches.
- **Requests are not idempotent.** There are no idempotency keys, so a retried
  deposit applies twice. 
- **Testing is not required**

### Concurrency

- **Per-account `ReentrantLock`, acquired in ascending account-id order.** The
  consistent ordering is what prevents two concurrent opposing transfers from
  deadlocking.
- **Contention fails fast rather than queueing.** Lock acquisition times out
  after 2 seconds and the request errors instead of waiting indefinitely.
- **A transfer validates before moving any money.** The locks provide
  mutual exclusion but no rollback pattern like *SAGA* is implemented, so
  correctness depends on no failures after the first balance has changed.
- **Reads are not isolated from in-flight transfers.** `getBalance()` takes no
  lock, so a concurrent `GET /accounts` can observe the two accounts in a
  transfer on either side of the update. Individual balances are always
  internally consistent; a multi-account snapshot is not.

- **Transfer history is recorded but has no endpoint.** `TransferRepository`
  keeps the 50 most recent outgoing transfers per account, so the recipient has
  no info.

## Running it

### With Docker

```bash
docker compose up --build
```

- Frontend: http://localhost:5173
- Backend: http://localhost:8080

Both ports are bound to `127.0.0.1` only.

`VITE_API_URL` is the base URL the *browser* uses to reach the backend, so it
must be a host-reachable address rather than the compose-internal `backend`
hostname. Vite inlines it at build time, so overriding it needs a rebuild, not
just a restart:

```bash
cp .env.example .env     # then edit VITE_API_URL
docker compose up --build
```

### Locally

Requires JDK 27 and [Bun](https://bun.sh). Run each in its own terminal.

```bash
# backend → http://localhost:8080
cd backend && ./gradlew bootRun
```

```bash
# frontend → http://localhost:5173
cd frontend && bun install && bun run dev
```

The backend only allows CORS requests from `http://localhost:5173`, so serve the
frontend on that port or widen the origins in
`backend/src/main/java/com/revel8/backend/config/CorsConfig.java`.

The frontend defaults to `http://localhost:8080` when `VITE_API_URL` is unset,
so no configuration is needed for the standard local setup.

## Other commands

```bash
cd frontend && bun run typecheck     # tsc --noEmit
cd frontend && bun run lint          # eslint
cd frontend && bun run build         # production bundle into dist/
```

## API

Base path `/api/v1`. All amounts are integer **cents**, never decimals.

| Method | Path | Body | Purpose |
| --- | --- | --- | --- |
| `POST` | `/accounts` | — | Create an account, returns its id |
| `GET` | `/accounts?offset=0&limit=200` | — | List accounts, paginated (`limit` max 200) |
| `GET` | `/accounts/{id}` | — | Fetch one account |
| `POST` | `/accounts/{id}/deposit` | `{"amount": 500}` | Pay in |
| `POST` | `/accounts/{id}/withdraw` | `{"amount": 500}` | Pay out |
| `POST` | `/transfer` | `{"fromAccountId": 1, "toAccountId": 2, "amount": 500}` | Move money between accounts |

Errors are returned as RFC 9457 problem details, with the human-readable
message in the `detail` field:

```json
{ "detail": "Account not found: 999", "status": 404, "title": "Not Found" }
```

`400` invalid input · `404` unknown account · `405` wrong method ·
`422` insufficient funds · `500` unexpected failure
