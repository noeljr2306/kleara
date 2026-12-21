import Link from "next/link";
import { db } from "@/prisma/db";
import { formatKobo } from "@/lib/money";
import { Check, AlertCircle, Plus } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const transactions = await db.orm.public.Transaction.include("orderSlug")
    .orderBy((transaction) => transaction.createdAt.desc())
    .all();

  const clearedTotal = transactions
    .filter((t) => t.status === "CLEARED")
    .reduce((sum, t) => sum + t.netKobo, BigInt(0));

  const feeTotal = transactions
    .filter((t) => t.status === "CLEARED")
    .reduce((sum, t) => sum + t.feeKobo, BigInt(0));

  const flaggedCount = transactions.filter(
    (t) => t.status === "FLAGGED",
  ).length;

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-[-0.025em] text-zinc-950">
            Ledger
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Real-time transfer verification and fee-split settlement records.
          </p>
        </div>
        <Link
          href="/dashboard/slugs"
          className="inline-flex items-center gap-1.5 bg-zinc-950 px-3.5 py-2 text-xs font-medium text-white hover:bg-zinc-800 transition-colors"
        >
          <Plus className="h-3.5 w-3.5" />
          New order slug
        </Link>
      </div>

      {/* KPI Strip */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="border border-zinc-200 bg-white p-5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            Net Cleared
          </div>
          <div className="mt-2 font-mono text-2xl font-semibold text-zinc-950 tabular-nums">
            {formatKobo(clearedTotal)}
          </div>
        </div>
        <div className="border border-zinc-200 bg-white p-5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            Platform Fees Collected
          </div>
          <div className="mt-2 font-mono text-2xl font-semibold text-zinc-950 tabular-nums">
            {formatKobo(feeTotal)}
          </div>
        </div>
        <div className="border border-zinc-200 bg-white p-5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            Flagged / Held
          </div>
          <div className="mt-2 font-mono text-2xl font-semibold text-red-800 tabular-nums">
            {flaggedCount}
          </div>
        </div>
      </div>

      {/* Live Transactions Table */}
      <div className="border border-zinc-200 bg-white overflow-x-auto">
        <div className="border-b border-zinc-200 px-5 py-3 bg-zinc-50/70 flex items-center justify-between">
          <span className="font-mono text-xs font-medium text-zinc-900">
            RECENT TRANSACTIONS ({transactions.length})
          </span>
        </div>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-zinc-200 text-[11px] uppercase tracking-wider text-zinc-500">
              <th className="py-3 pl-5 pr-3 font-medium">Reference</th>
              <th className="py-3 px-3 font-medium">Order Slug</th>
              <th className="py-3 px-3 font-medium">Bank</th>
              <th className="py-3 px-3 font-medium text-right">Gross</th>
              <th className="py-3 px-3 font-medium text-right">Fee</th>
              <th className="py-3 px-3 font-medium text-right">Net</th>
              <th className="py-3 pl-3 pr-5 font-medium text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 text-sm">
            {transactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-zinc-50 transition-colors">
                <td className="py-3.5 pl-5 pr-3 font-mono text-xs text-zinc-900 whitespace-nowrap">
                  {tx.reference}
                </td>
                <td className="py-3.5 px-3 font-mono text-xs text-zinc-600 whitespace-nowrap">
                  {tx.orderSlug ? `/${tx.orderSlug.slug}` : "—"}
                </td>
                <td className="py-3.5 px-3 text-xs text-zinc-700 whitespace-nowrap">
                  {tx.bankName}
                </td>
                <td className="py-3.5 px-3 text-right font-mono text-xs tabular-nums whitespace-nowrap">
                  {formatKobo(tx.grossKobo)}
                </td>
                <td className="py-3.5 px-3 text-right font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                  {formatKobo(tx.feeKobo)}
                </td>
                <td className="py-3.5 px-3 text-right font-mono text-xs font-medium text-zinc-950 tabular-nums whitespace-nowrap">
                  {formatKobo(tx.netKobo)}
                </td>
                <td className="py-3.5 pl-3 pr-5 text-right whitespace-nowrap">
                  {tx.status === "CLEARED" ? (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                      <Check className="h-3 w-3 stroke-[2.5]" /> Cleared
                    </span>
                  ) : tx.status === "FLAGGED" ? (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-red-800 bg-red-50 border border-red-200 px-2 py-0.5 rounded">
                      <AlertCircle className="h-3 w-3 stroke-[2.5]" /> Flagged
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-700 bg-zinc-100 border border-zinc-200 px-2 py-0.5 rounded">
                      Pending
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
