# AranVizhi (அரண் விழி)
### Protective Gaze for Honest Rural Infrastructure Planning

**AranVizhi** is an offline-first, bilingual (English & Tamil) rural infrastructure audit and priority-ranking prototype designed for Tamil Nadu Panchayat Unions. It verifies field evidence without internet connectivity, ranks missing or broken basic services fairly across outer hamlets, and locks every administrative decision in a tamper-proof SHA-256 hash-chained ledger.

---

## Core Features

* **Four Non-Binary Asset States:** Moves beyond simple "Yes/No" facility counts by tracking **Not Available**, **Broken Asset**, **Disputed Evidence**, and **Verified Functional** states.
* **Strict Role-Based Access Control (RBAC):** Dedicated login/registration portals and role-tailored sidebars for four distinct roles:
  1. **Field Entry:** Captures offline GPS site surveys, queues records locally, and triggers duplicate photo checks.
  2. **Block Officer:** Reviews disputed entries, resolves **Anomaly Photo Radar** flags, and approves asset states.
  3. **Rule Admin:** Configures priority scoring weights, freezes rules for the block cycle, and runs **Attack-the-Ranking** security simulations.
  4. **Public Audit:** Enables citizens and village elders to inspect transparent block rankings and verify **Why-This-Rank QR Receipts**.
* **Tamper-Proof Audit Ledger:** Chains every field submission, radar flag, rule lock, and approval using deterministic `SHA-256` hashes so silent rank edits are immediately exposed.
* **Elderly-Friendly & Bilingual UI:** Built with large, high-contrast typography, color-coded status cards, dark action buttons, and instant **English / தமிழ்** switching.

---

## Validation Dataset & Scale

To build and test this working prototype, we used **synthetic datasets (practice data) for 30 rural settlements across 3 Tamil Nadu Panchayat Blocks**—**Melur Block (Madurai)**, **Thiruppuvanam Block (Sivaganga)**, and **Orathanadu Block (Thanjavur)**—calibrated to official Tamil Nadu rural development counts:
* **388** Panchayat Union Blocks
* **12,482** Village Panchayats (Councils)
* **79,026** Rural Habitations (Settlements)

> **Disclaimer:** All user accounts, settlement records, and audit entries in this repository are 100% synthetic dummy data created strictly for prototype validation. No external API keys or live government databases are connected.

---

## Demo Credentials (1-Click Login Available)

| Role | Demo User ID | PIN | Authority Scope |
| :--- | :--- | :--- | :--- |
| **Field Entry** | `TN-FLD-101` | `1234` | Offline survey capture & sync queue |
| **Block Officer** | `TN-BDO-202` | `2026` | Resolve disputes & photo radar alerts |
| **Rule Admin** | `TN-ADM-303` | `9999` | Lock scoring weights & run security tests |
| **Public Audit** | `CITIZEN-404` | `1111` | Inspect rankings & scan QR receipts |

---

## Tech Stack

* **Frontend:** HTML5, Tailwind CSS (CDN), Vanilla JavaScript (ES6+)
* **Typography:** Google Fonts (*Plus Jakarta Sans* & *Noto Sans Tamil*)
* **Verification & Security:** SHA-256 hash-chaining & offline client-side QR generation (`QRCode.js`)
* **Deployment:** Zero-dependency static web app hosted via GitHub Pages

---

## Running Locally

1. Clone the repository:
   ```bash
   git clone [https://github.com/sdheepshika-code/aranvizhi.git](https://github.com/sdheepshika-code/aranvizhi.git)
