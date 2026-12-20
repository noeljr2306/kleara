import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HeroLedgerMockup from "@/components/HeroLedgerMockup";
import { KlearaLogo } from "@/components/KlearaLogo";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-950">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-[#FAFAFA]/90 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <Link
            href="/"
            className="flex items-center gap-2 font-semibold tracking-tight text-zinc-950"
          >
            <KlearaLogo className="h-5 w-5" />
            <span>Kleara</span>
          </Link>

          <nav className="hidden items-center gap-7 text-sm text-zinc-600 md:flex">
            <a
              href="#capabilities"
              className="hover:text-zinc-950 transition-colors"
            >
              Capabilities
            </a>
            <a
              href="#workflow"
              className="hover:text-zinc-950 transition-colors"
            >
              Workflow
            </a>
            <a
              href="#architecture"
              className="hover:text-zinc-950 transition-colors"
            >
              Architecture
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 bg-zinc-950 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800"
            >
              Open Dashboard
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main>
        <section className="mx-auto max-w-6xl px-6 pt-16 pb-14 lg:pt-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-semibold tracking-[-0.035em] leading-[1.08] text-zinc-950 sm:text-5xl lg:text-6xl">
              Payment reconciliation for vendors who can’t afford fake receipts.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
              Kleara verifies bank transfers automatically, catches edited
              proof-of-payment screenshots, and splits vendor fees inside one
              auditable ledger.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
              >
                Launch workspace
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#workflow"
                className="inline-flex items-center border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-400"
              >
                How it works
              </a>
            </div>
          </div>

          {/* Interactive Ledger Specimen */}
          <div className="mt-14">
            <HeroLedgerMockup />
          </div>
        </section>

        {/* Capabilities — Editorial Horizontal Rows instead of 3 boxed cards */}
        <section
          id="capabilities"
          className="border-t border-zinc-200 bg-white"
        >
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="grid gap-4 lg:grid-cols-12 pb-12 border-b border-zinc-200">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                  Capabilities
                </p>
              </div>
              <div className="lg:col-span-8">
                <h2 className="text-2xl font-semibold tracking-[-0.025em] text-zinc-950 sm:text-3xl">
                  Built to replace manual bank-app checks and WhatsApp
                  screenshot reviews.
                </h2>
              </div>
            </div>

            <div className="divide-y divide-zinc-200">
              <div className="grid gap-4 py-10 lg:grid-cols-12">
                <div className="lg:col-span-4 font-medium text-zinc-950">
                  01 / Receipt Verification
                </div>
                <div className="lg:col-span-8 max-w-2xl text-sm leading-relaxed text-zinc-600">
                  Every uploaded transfer receipt runs through OCR extraction
                  and image-metadata checks to catch altered digits, mismatched
                  sender details, and duplicate submissions before an order is
                  fulfilled.
                </div>
              </div>

              <div className="grid gap-4 py-10 lg:grid-cols-12">
                <div className="lg:col-span-4 font-medium text-zinc-950">
                  02 / Fee-Splitting Ledger
                </div>
                <div className="lg:col-span-8 max-w-2xl text-sm leading-relaxed text-zinc-600">
                  Generate unique order slugs per vendor or storefront. Define
                  fee-bearer rules once—Kleara calculates gross, fee, and net
                  settlement balances automatically in double-entry PostgreSQL
                  records.
                </div>
              </div>

              <div className="grid gap-4 py-10 lg:grid-cols-12">
                <div className="lg:col-span-4 font-medium text-zinc-950">
                  03 / Dispute Resolution Queue
                </div>
                <div className="lg:col-span-8 max-w-2xl text-sm leading-relaxed text-zinc-600">
                  Flagged transfers, partial payments, and customer claims land
                  in one queue with attached receipt evidence, timestamps, and
                  immutable audit history.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Workflow */}
        <section
          id="workflow"
          className="border-t border-zinc-200 bg-[#FAFAFA]"
        >
          <div className="mx-auto max-w-6xl px-6 py-20">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-10">
              Settlement Flow
            </p>
            <div className="grid gap-10 md:grid-cols-3">
              <div className="border-t border-zinc-950 pt-5">
                <div className="font-mono text-xs text-zinc-500">Step 1</div>
                <h3 className="mt-2 text-base font-semibold text-zinc-950">
                  Issue an order slug
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Merchants create a payment link with exact amount, currency,
                  and fee-bearer configuration.
                </p>
              </div>
              <div className="border-t border-zinc-950 pt-5">
                <div className="font-mono text-xs text-zinc-500">Step 2</div>
                <h3 className="mt-2 text-base font-semibold text-zinc-950">
                  Verify proof of transfer
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Buyers upload transfer confirmation; Kleara scores
                  authenticity and checks against incoming references.
                </p>
              </div>
              <div className="border-t border-zinc-950 pt-5">
                <div className="font-mono text-xs text-zinc-500">Step 3</div>
                <h3 className="mt-2 text-base font-semibold text-zinc-950">
                  Reconcile &amp; settle
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Cleared funds post straight to the vendor ledger with exact
                  net payout figures.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Architecture */}
        <section
          id="architecture"
          className="border-t border-zinc-200 bg-white"
        >
          <div className="mx-auto max-w-6xl px-6 py-16">
            <div className="grid gap-8 lg:grid-cols-12 items-start">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                  Infrastructure
                </p>
              </div>
              <div className="lg:col-span-8 grid gap-6 sm:grid-cols-3 text-sm">
                <div>
                  <div className="font-medium text-zinc-950">
                    PostgreSQL Ledger
                  </div>
                  <p className="mt-1 text-zinc-600 text-xs leading-relaxed">
                    ACID-compliant double-entry balances deployed on Azure
                    Database for PostgreSQL.
                  </p>
                </div>
                <div>
                  <div className="font-medium text-zinc-950">
                    Document Intelligence
                  </div>
                  <p className="mt-1 text-zinc-600 text-xs leading-relaxed">
                    Structured OCR parsing and anomaly scoring via Azure AI
                    services.
                  </p>
                </div>
                <div>
                  <div className="font-medium text-zinc-950">
                    Multi-Tenant Isolation
                  </div>
                  <p className="mt-1 text-zinc-600 text-xs leading-relaxed">
                    Workspace-scoped vendor records, role-based access, and
                    audit logs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-[#FAFAFA]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 bg-zinc-950" />
            <span className="font-medium text-zinc-900">Kleara</span>
            <span>· © 2026 · Private MVP</span>
          </div>
          <div className="font-mono text-[11px] text-zinc-400">
            Submitted as PayOps AI
          </div>
        </div>
      </footer>
    </div>
  );
}
