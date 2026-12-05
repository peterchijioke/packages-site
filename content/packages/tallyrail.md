# TallyRail — African Financial Infrastructure Platform

Programmable **Multi-Currency Double-Entry Core Ledger**, **Safe Payment Orchestration (Auto-TSQ & Circuit-Breaking Failover)**, and **Automated 3-Way Settlement Reconciliation** for African Microfinance Banks (MFBs), SACCOs, and Fintechs.

Built as a pure-software **Technology Service Provider (TSP)** layer—delivering Day-1 settlement leakage protection without ripping out legacy Core Banking Applications (Qore/BankOne, WoodCore, Fineract) or requiring a banking license.

---

## Core Capabilities (Phase 1 MVP)

1. **Immutable Multi-Currency Double-Entry Ledger (`internal/ledger` + `migrations/001_init_schema.sql`)**
   - Exact `int64` minor-unit math (`NGN` kobo, `KES` cents, `GHS` pesewas, `USD` cents, `USDC` 6-decimal micro-units)—zero floating-point drift.
   - Two-phase in-flight holds (`ACTIVE` → `COMMITTED` / `VOIDED`) so timed-out bank transfers never double-spend customer balances.
   - PostgreSQL `BEFORE UPDATE OR DELETE` triggers strictly forbid mutating historical journals; all adjustments post balanced reversing journals.

2. **Safe Nigeria-First Payment Orchestrator & Auto-TSQ (`internal/orchestrator`, `internal/rails`)**
   - Country-agnostic `RailAdapter` interface launching with **NIBSS/NIP**, **Paystack**, and **Monnify**.
   - **Zero Blind-Retry Safety Rule:** Instant failover (`nibss_nip` → `paystack`) triggers *only* on confirmed pre-debit switch errors (e.g., NIP `91` Beneficiary Bank Unavailable). Ambiguous timeouts (`09` Request in Progress / HTTP 504) enter `PENDING_TSQ` and self-heal via exponential Auto-TSQ polling (`25` non-debit auto-reversal guarded by a switch propagation grace window).

3. **Automated 3-Way Reconciliation Engine (`internal/recon`)**
   - Supports both **Zero-Risk MFB Shadow Pilot Mode** (CSV upload of CBA export + PSP/NIBSS settlement file) and **Live Platform 3-Way Mode**.
   - Automatically classifies `STATUS_CONFLICT_SETTLED` (settled after local refund), `STATUS_CONFLICT_UNSETTLED` (customer debited, absent at T+1), `MISSING_IN_LEDGER` (missed virtual-account webhook), `DUPLICATE_DEBIT`, and `FEE_OR_AMOUNT_MISMATCH` (e.g., ₦50 CBN EMTL stamp-duty drift).

4. **Maker-Checker Ops Governance & Developer Chaos Sandbox (`internal/governance`, `web/`)**
   - Enforces `maker_id != checker_id` before posting reconciliation backfills or stuck-hold reversals.
   - Next.js Operations & Developer Sandbox Portal with deterministic magic test accounts (`0000000000`, `0000000009`, `0000000025`, `0000000091`) and 1-click synthetic Nigerian T+1 settlement CSV generation.

---

## Quick Start

### Launch Entire Stack in One Command (Docker Compose)
Starts **PostgreSQL 16** (`:5433`), **Redis 7** (`:6380`), **Go Unified API (`:8090`)**, **Auto-TSQ Worker**, and **Next.js MFB Ops & Sandbox Portal (`:3000`)**:

```bash
docker compose up --build -d
```

Then open `http://localhost:3000` (API healthcheck: `http://localhost:8090/healthz`).
To stop all containers: `docker compose down`.

---

### Local Development (Without Docker)

#### 1. Run Backend Test Suite (with Race Detector)
```bash
go test -race -v ./...
```

### 2. Start the Unified Go API & Auto-TSQ Engine (`:8080`)
```bash
go run ./cmd/api
```

### 3. Start the Next.js MFB Ops & Sandbox Portal (`:3000`)
```bash
cd web
npm install
npm run dev
```
Open `http://localhost:3000` to inspect live settlement pools, trigger simulated NIP `09`/`91`/`25` chaos transfers, run a 3-way T+1 shadow reconciliation audit, and test Maker-Checker role approvals.
