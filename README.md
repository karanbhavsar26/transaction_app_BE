# Backend (Transaction Reconciliation Service)

## Overview

This is a simple Node.js service that handles transaction reconciliation logic.
It stores incoming and outgoing transactions and exposes an API to fetch unmatched incoming transactions.

The idea is:

* Incoming transactions may reference an outgoing transaction
* If that outgoing transaction exists → it's considered matched
* Otherwise → it shows up in unmatched list

---

## Tech Stack

* Node.js (Express)
* PostgreSQL (Supabase used during development)

---

## Setup

### 1. Install dependencies

```bash
cd backend
npm install
```

### 2. Environment variables

Create `.env` file:

```env
DATABASE_URL=postgresql://postgres:<password>@db.<project>.supabase.co:5432/postgres
PORT=5000
CLIENT_URL=http://localhost:5173
```

---

### 3. Run server

```bash
npm run dev
```

Server starts on:

```
http://localhost:5000
```

---

## Database

Table: `transactions`

Columns:

* id (primary key)
* transaction_id (unique)
* reference_id (nullable)
* amount
* type (incoming / outgoing)
* status
* created_at

### Notes

* Table is auto-created on server start if not present
* Indexes are also created automatically

---

## Indexing Decisions

Indexes added on:

* `transaction_id` → fast lookup + uniqueness
* `reference_id` → used in matching
* `type` → filtering optimization

This helps improve performance of the unmatched query.

---

## APIs

### 1. Create Incoming

`POST /transactions/incoming`

```json
{
  "transaction_id": "txn_1001",
  "amount": 500,
  "reference_id": "txn_2001"
}
```

* Idempotent (duplicate ignored)
* Validates input

---

### 2. Create Outgoing

`POST /transactions/outgoing`

```json
{
  "transaction_id": "txn_2001",
  "amount": 500
}
```

* Rejects duplicates (409)

---

### 3. Get Unmatched

`GET /transactions/unmatched?page=1&limit=10`

Returns:

* Incoming transactions
* With reference_id present
* But no matching outgoing transaction

---

## Matching Logic

```text
incoming.reference_id === outgoing.transaction_id
```

If match exists → excluded from unmatched list

---

## Query Strategy

Used LEFT JOIN:

* Join incoming with outgoing
* If no match → outgoing is NULL
* Filter those records

This is efficient with indexes.

---

## Error Handling

Consistent response format:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Amount must be positive"
  }
}
```

---

## Duplicate Handling

* Unique constraint on `transaction_id`
* Incoming uses `ON CONFLICT DO NOTHING`
* Outgoing returns `409`

---

## Logging

Basic request logging added:

```
GET /transactions/unmatched
POST /transactions/incoming
```

---

## Notes

* Clean separation: controller → service → DB
* Uses async/await
* Simple but scalable structure

---

## Possible Improvements

* Idempotency key support
* Status updates (MATCHED / UNMATCHED)
* Unit tests
* Better logging (winston/pino)

---
