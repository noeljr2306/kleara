# Kleara

**Payment reconciliation for vendors who cannot afford fake receipts.**

Kleara is a private MVP for verifying bank transfers, detecting suspicious
proof-of-payment receipts, and reconciling fees in a clear, auditable ledger.
It is currently developed and presented as **PayOps AI** for Microsoft for
Startups.

<div align="center">

**[View the product brief](#product-overview)** ·
**[Run locally](#getting-started)** ·
**[Current roadmap](#roadmap)**

</div>

---

## Product Overview

Traditional social-commerce and SMB payment workflows often rely on screenshot
reviews and spreadsheets. Kleara explores a structured workflow where merchants
can issue payment references, compare submitted proof against transfer details,
and keep a traceable settlement record.

### What the interface covers

| Capability | What it provides |
| --- | --- |
| **Receipt review** | OCR, metadata, sender, amount, and duplicate-submission checks |
| **Fee splitting** | Clear gross, fee, and net settlement calculations |
| **Reconciliation queue** | Cleared, flagged, and pending transfer states |
| **Audit detail** | Timestamps, match confidence, and evidence notes |

> Receipt scoring is presented as a first-line risk signal, not a substitute
> for confirmation of settled bank funds.

## Preview

The landing page includes a responsive reconciliation specimen with selectable
ledger rows and an audit-detail inspector.

```text
┌─────────────────────────────────────────────────────────────┐
│ LEDGER / RECONCILIATION QUEUE               SELECT A ROW    │
├───────────────────────────────────────┬─────────────────────┤
│ Reference  | Merchant | Amount | Status│ Audit Detail        │
│ KLR-...    | Zara...  | ₦185,000 | OK │ Transfer review     │
│ KLR-...    | Nova...  | ₦140,000 | !  │ Fee and audit trail │
└───────────────────────────────────────┴─────────────────────┘
```

## Tech Stack

- **Framework:** Next.js 16 App Router
- **Language:** TypeScript
- **UI:** React 19 and Tailwind CSS 4
- **Typography:** Inter and JetBrains Mono
- **Motion:** Framer Motion
- **Icons:** Lucide React
- **Target infrastructure:** Azure PostgreSQL, Azure AI Document Intelligence,
  and Azure App Service

## Project Structure

```text
kleara/
├── public/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── favicon.ico
│   └── components/
│       ├── HeroLedgerMockup.tsx
│       └── KlearaLogo.tsx
├── eslint.config.mjs
├── next.config.ts
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm

### Installation

```bash
git clone https://github.com/noeljr2306/kleara.git
cd kleara
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint checks |

## Roadmap

- [x] Brand and visual direction
- [x] Responsive marketing page
- [x] Interactive reconciliation ledger specimen
- [ ] Public order slug and payment link creation
- [ ] Receipt upload and document-analysis pipeline
- [ ] Persistent PostgreSQL ledger and authenticated workspaces
- [ ] Bank webhook verification and dispute workflow
- [ ] Azure deployment

## Security and Trust

Kleara does not custody merchant funds. Payments are intended to settle directly
to the merchant's own account, while Kleara provides verification status,
calculated fees, and an auditable trail.

## License

Proprietary. Copyright © 2026 Kleara. All rights reserved.
