# AranVizhi (அரண் விழி)
### Protective Gaze for Honest Rural Infrastructure Planning

**AranVizhi** is an offline-first, bilingual (English & Tamil) rural infrastructure audit and priority-ranking web application designed for Tamil Nadu Panchayat Unions. It verifies field evidence without internet connectivity, ranks missing or broken basic services fairly across outer hamlets, and locks every administrative decision in a tamper-proof `SHA-256` hash-chained ledger.

---

## Core Features

* **Four Non-Binary Asset States:** Tracks **Not Available**, **Broken Asset**, **Disputed Evidence**, and **Verified Functional** states instead of misleading binary facility counts.
* **Strict Role-Based Access Control (RBAC):** Dedicated role portals with a unified Sign In / Register card and role-tailored left sidebar navigation:
  1. **Field Entry:** Offline GPS site photo & survey capture, local sync queue, and duplicate photo checks.
  2. **Block Officer:** Reviews disputed records, resolves **Anomaly Photo Radar** alerts, and approves asset states.
  3. **Rule Admin:** Configures priority scoring weights, freezes rules for the block cycle, and runs **Attack-the-Ranking** tamper simulations.
  4. **Public Audit:** Enables citizens and village elders to inspect transparent block rankings and scan **Why-This-Rank QR Receipts**.
* **Tamper-Proof SHA-256 Audit Ledger:** Chains every field submission, photo radar flag, rule lock, and officer approval (`Prev Hash` → `Current Hash`) so silent edits are immediately exposed.
* **Elderly-Friendly & Bilingual UI:** High-contrast typography, color-coded status cards, dark action buttons, smooth micro-animations, and instant **English / தமிழ்** switching.

---

## Validation Dataset & Scale

To build and test this working prototype, we used **synthetic datasets (practice data) for 30 rural settlements across 3 Tamil Nadu Panchayat Blocks**—**Melur Block (Madurai)**, **Thiruppuvanam Block (Sivaganga)**, and **Orathanadu Block (Thanjavur)**—calibrated to official Tamil Nadu rural development counts:
* **388** Panchayat Union Blocks
* **12,482** Village Panchayats (Councils)
* **79,026** Rural Habitations (Settlements)

> **Disclaimer:** All user accounts, settlement records, and audit entries in this repository are 100% synthetic practice data created strictly for prototype validation. No external API keys or live government databases are connected.

---

## Demo Credentials (1-Click Login Available)

| Role | Demo User ID | PIN | Authority Scope |
| :--- | :--- | :--- | :--- |
| **Field Entry** | `TN-FLD-101` | `1234` | Offline survey capture & sync queue |
| **Block Officer** | `TN-BDO-202` | `2026` | Resolve disputes & photo radar alerts |
| **Rule Admin** | `TN-ADM-303` | `9999` | Lock scoring weights & run security tests |
| **Public Audit** | `CITIZEN-404` | `1111` | Inspect rankings & verify QR receipts |

---

## Tech Stack & Project Structure

* **Frontend:** React, TypeScript, Tailwind CSS, Vite
* **Typography:** Google Fonts (*Plus Jakarta Sans* & *Noto Sans Tamil*)
* **Verification & Security:** Client-side `SHA-256` hash-chaining & offline scannable QR receipt generation

```text
├── index.html          # Root HTML entry point
├── package.json        # Project dependencies & scripts
├── vite.config.ts      # Vite bundler configuration
├── tsconfig.json       # TypeScript configuration
├── src/
│   ├── App.tsx         # Role portals, RBAC views, ledger & QR receipt logic
│   ├── main.tsx        # React DOM mount
│   └── index.css       # Tailwind styles & elderly-friendly animations
└── tests/
    └── aranvizhi.test.ts
