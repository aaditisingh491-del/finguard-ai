# FinGuard

FinGuard is a simulated financial ledger and risk analysis portfolio application. All balances and transactions are synthetic: it does not connect bank accounts, process payments, or move real money.

## Live demo

[Open FinGuard](https://finguard-ai-kt1m.onrender.com/) — a synthetic financial simulation hosted on Render’s free tier. The service may take time to wake after inactivity.

## Interface

![FinGuard desktop landing page](docs/screenshots/landing-desktop.jpg)

[View the mobile landing page](docs/screenshots/landing-mobile.jpg).

The landing page includes an accessible carousel with manual controls, pause and reduced-motion support. The dashboard provides an interactive activity chart, searchable transactions, rule-based alerts, a risk gauge, and Gemini-powered advisory analysis.

## Features

- Private user accounts with bcrypt password hashing, HTTP-only JWT cookies, same-origin checks and rate limits.
- PostgreSQL double-entry journal, atomic transfers, per-user serialization, insufficient-funds checks, and idempotent retries. Amounts are stored as integer paise. Alerts identify high amounts, unusual transaction velocity and deviations from recent activity; they do not block or approve transfers.
- A responsive dashboard, synthetic opening balances and activity, risk alerts, transaction history and journal. Optional Gemini summaries are advisory only and cannot call tools or change balances.
- Validation, security headers, audit records, and a Render configuration.

## Local setup

1. Create a **separate, dedicated Supabase project/database for FinGuard**. Do not use the TeamOS database or credentials. Use the Supabase connection pooler if appropriate for your network; URL-encode special characters in the password.
2. Install Node.js 20 or later, then run `npm ci`.
3. Copy `.env.example` to `.env` and set `DATABASE_URL` and a long random `JWT_SECRET` (at least 32 characters). Optionally set `GEMINI_API_KEY` and `GEMINI_MODEL`. Never commit or share credentials.
4. Run `npm run migrate` once against the dedicated empty database, then `npm start`. Open http://localhost:3000 and register to generate a private synthetic ledger.

The connection follows TeamOS's verified TLS approach: it checks the certificate and hostname and uses the bundled Supabase root CA for Supabase hosts. Set `DB_SSL_CA` to a trusted CA file for another provider or leave it unset for Node's trusted roots. Remove `sslmode`, `sslrootcert`, `sslcert`, and `sslkey` from the URL because pg connection-string options can override TLS settings. TLS verification is never disabled. The bundled CA source is [Supabase's published certificate](https://supabase.com/docs/guides/integrations/build-a-supabase-oauth-integration/database-token-access-for-trusted-partners); consult [Supabase connection guidance](https://supabase.com/docs/guides/database/connecting-to-postgres) for current connection options.

## API

`POST /api/register`, `POST /api/login`, `POST /api/logout`, `GET /api/me`, `GET /api/dashboard`, `GET /api/journal`, `POST /api/transfers`, and `POST /api/insights`. Authenticated requests use a same-origin session cookie. Transfers accept `sourceId`, `destinationId`, `amountPaise` (positive integer), `description`, and a UUID `idempotencyKey`. Retrying the same key and payload returns the original transaction; reusing it for different details returns 409. A new key denotes a new transfer even if the other fields match.

## Verification

Run `npm test` and `npm audit`. To run database, concurrency, and live Gemini tests, use `npm run test:integration` against a dedicated FinGuard database with `GEMINI_API_KEY` configured. The suite creates uniquely named synthetic users and removes them afterward; never run it against TeamOS or a database containing important data. Do not enter confidential transaction descriptions: enabling insights sends recent descriptions and amounts to Google.

## Render

This repository includes a free web service Blueprint. Apply the migration to the dedicated Supabase database **before** starting the service. Configure `DATABASE_URL`, the generated `JWT_SECRET`, and optionally `GEMINI_API_KEY` in Render; set `APP_ORIGIN` to the exact HTTPS origin if using a custom domain. Render free instances may sleep, and external services have their own free-tier quotas. Do not deploy or push secrets. A production launch requires operational monitoring, backups, incident response, independent security review, and appropriate compliance review; this portfolio demo is not a real-money banking system.
