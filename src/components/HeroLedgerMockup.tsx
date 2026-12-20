"use client";

import { useState } from "react";
import { ArrowUpRight, Check, AlertCircle, FileText } from "lucide-react";

type LedgerRow = {
  id: string;
  reference: string;
  vendor: string;
  slug: string;
  gross: string;
  fee: string;
  net: string;
  bank: string;
  status: "cleared" | "flagged" | "pending";
  note: string;
  timestamp: string;
  confidence: string;
};

const ROWS: LedgerRow[] = [
  {
    id: "1",
    reference: "KLR-2026-0841",
    vendor: "Zara Apparel Lagos",
    slug: "/zara-drop-09",
    gross: "₦185,000.00",
    fee: "₦1,850.00",
    net: "₦183,150.00",
    bank: "GTBank Transfer",
    status: "cleared",
    note: "OCR text layer matches bank alert payload. Sender name and timestamp verified.",
    timestamp: "16:14:02 WAT",
    confidence: "99.4%",
  },
  {
    id: "2",
    reference: "KLR-2026-0840",
    vendor: "Nova Gadgets Abuja",
    slug: "/nova-airpods-pro",
    gross: "₦140,000.00",
    fee: "₦1,400.00",
    net: "₦0.00",
    bank: "Access Bank",
    status: "flagged",
    note: "Held: Inconsistent font baseline on amount digits and stripped EXIF creation date.",
    timestamp: "16:12:48 WAT",
    confidence: "14.2%",
  },
  {
    id: "3",
    reference: "KLR-2026-0839",
    vendor: "Midas Home Studio",
    slug: "/midas-lamp-set",
    gross: "₦64,500.00",
    fee: "₦645.00",
    net: "₦63,855.00",
    bank: "Zenith Transfer",
    status: "cleared",
    note: "Exact amount match with automated fee-bearer split applied to vendor balance.",
    timestamp: "16:08:19 WAT",
    confidence: "98.8%",
  },
  {
    id: "4",
    reference: "KLR-2026-0838",
    vendor: "Kano Leather Co.",
    slug: "/klc-weekender",
    gross: "₦92,000.00",
    fee: "₦920.00",
    net: "₦91,080.00",
    bank: "FirstBank",
    status: "pending",
    note: "Awaiting final credit confirmation webhook from receiving settlement account.",
    timestamp: "16:05:51 WAT",
    confidence: "—",
  },
];

function StatusTag({ status }: { status: LedgerRow["status"] }) {
  if (status === "cleared") {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
        <Check className="h-3 w-3 stroke-[2.5]" />
        Cleared
      </span>
    );
  }
  if (status === "flagged") {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-red-800 bg-red-50 border border-red-200 px-2 py-0.5 rounded">
        <AlertCircle className="h-3 w-3 stroke-[2.5]" />
        Flagged
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 bg-zinc-100 border border-zinc-200 px-2 py-0.5 rounded">
      Pending
    </span>
  );
}

export default function HeroLedgerMockup() {
  const [activeId, setActiveId] = useState<string>(ROWS[1].id);
  const active = ROWS.find((r) => r.id === activeId) ?? ROWS[0];

  return (
    <div className="border border-zinc-200 bg-white">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 px-5 py-3 bg-zinc-50/70">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-medium text-zinc-900">
            LEDGER / RECONCILIATION QUEUE
          </span>
          <span className="text-xs text-zinc-400">·</span>
          <span className="text-xs text-zinc-500">Live sample</span>
        </div>
        <span className="font-mono text-[11px] text-zinc-500">
          Select a row to inspect audit log
        </span>
      </div>

      {/* Split View: Table + Inspector */}
      <div className="grid lg:grid-cols-12">
        {/* Table */}
        <div className="lg:col-span-8 overflow-x-auto border-b lg:border-b-0 lg:border-r border-zinc-200">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-200 text-[11px] uppercase tracking-wider text-zinc-500">
                <th className="py-3 pl-5 pr-3 font-medium">Reference</th>
                <th className="py-3 px-3 font-medium">Merchant</th>
                <th className="py-3 px-3 font-medium text-right">Amount</th>
                <th className="py-3 pl-3 pr-5 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 text-sm">
              {ROWS.map((row) => {
                const isSelected = row.id === active.id;
                return (
                  <tr
                    key={row.id}
                    onClick={() => setActiveId(row.id)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? "bg-zinc-100/80" : "hover:bg-zinc-50"
                    }`}
                  >
                    <td className="py-3.5 pl-5 pr-3 font-mono text-xs text-zinc-700 whitespace-nowrap">
                      {row.reference}
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="font-medium text-zinc-900 whitespace-nowrap">
                        {row.vendor}
                      </div>
                      <div className="font-mono text-[11px] text-zinc-500">
                        {row.bank}
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-right font-mono text-xs text-zinc-900 tabular-nums whitespace-nowrap">
                      {row.gross}
                    </td>
                    <td className="py-3.5 pl-3 pr-5 text-right whitespace-nowrap">
                      <StatusTag status={row.status} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Side Inspector Panel */}
        <div className="lg:col-span-4 p-5 flex flex-col justify-between bg-zinc-50/40">
          <div>
            <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
              <div className="flex items-center gap-2 text-xs font-medium text-zinc-900">
                <FileText className="h-3.5 w-3.5 text-zinc-500" />
                Audit Detail
              </div>
              <span className="font-mono text-[11px] text-zinc-500">
                {active.timestamp}
              </span>
            </div>

            <dl className="mt-4 space-y-2.5 text-xs">
              <div className="flex justify-between">
                <dt className="text-zinc-500">Order slug</dt>
                <dd className="font-mono text-zinc-900">{active.slug}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-zinc-500">Gross transfer</dt>
                <dd className="font-mono text-zinc-900 tabular-nums">{active.gross}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-zinc-500">Fee split (1.0%)</dt>
                <dd className="font-mono text-zinc-600 tabular-nums">− {active.fee}</dd>
              </div>
              <div className="flex justify-between border-t border-zinc-200 pt-2.5 font-medium">
                <dt className="text-zinc-900">Net settlement</dt>
                <dd className="font-mono text-zinc-900 tabular-nums">{active.net}</dd>
              </div>
              <div className="flex justify-between pt-1">
                <dt className="text-zinc-500">Match confidence</dt>
                <dd className="font-mono text-zinc-900">{active.confidence}</dd>
              </div>
            </dl>

            <div className="mt-4 border-t border-zinc-200 pt-3">
              <p className="text-[11px] uppercase tracking-wider text-zinc-500 font-medium mb-1">
                Engine note
              </p>
              <p className="text-xs leading-relaxed text-zinc-700">
                {active.note}
              </p>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-zinc-200 flex items-center justify-between text-xs text-zinc-500">
            <span>Immutable log</span>
            <span className="inline-flex items-center gap-1 font-medium text-zinc-900">
              View trace <ArrowUpRight className="h-3 w-3" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}