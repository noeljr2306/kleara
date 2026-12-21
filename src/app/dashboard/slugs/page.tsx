import Link from "next/link";
import { db } from "@/prisma/db";
import { formatKobo } from "@/lib/money";
import { CreateSlugForm } from "@/components/CreateSlugForm";
import { toggleOrderSlug } from "./actions";
import { ExternalLink } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function OrderSlugsPage() {
  const workspace = await db.orm.public.Workspace.first();
  const slugs = await db.orm.public.OrderSlug.include(
    "transactions",
    (transactions) => transactions.count(),
  )
    .orderBy((orderSlug) => orderSlug.createdAt.desc())
    .all();

  return (
    <div className="space-y-8">
      <div className="border-b border-zinc-200 pb-6">
        <h1 className="text-2xl font-semibold tracking-[-0.025em] text-zinc-950">
          Order Slugs
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          Issue trackable checkout links with automated fee-bearer rules.
        </p>
      </div>

      <CreateSlugForm defaultFeeBp={workspace?.defaultFeeBp ?? 100} />

      <div className="border border-zinc-200 bg-white overflow-x-auto">
        <div className="border-b border-zinc-200 px-5 py-3 bg-zinc-50/70">
          <span className="font-mono text-xs font-medium text-zinc-900">
            ACTIVE &amp; ARCHIVED LINKS ({slugs.length})
          </span>
        </div>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-zinc-200 text-[11px] uppercase tracking-wider text-zinc-500">
              <th className="py-3 pl-5 pr-3 font-medium">Slug</th>
              <th className="py-3 px-3 font-medium">Item</th>
              <th className="py-3 px-3 font-medium text-right">Amount</th>
              <th className="py-3 px-3 font-medium">Fee Bearer</th>
              <th className="py-3 px-3 font-medium text-center">Submissions</th>
              <th className="py-3 pl-3 pr-5 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 text-sm">
            {slugs.map((s) => (
              <tr key={s.id} className="hover:bg-zinc-50 transition-colors">
                <td className="py-3.5 pl-5 pr-3 font-mono text-xs text-zinc-900 whitespace-nowrap">
                  /pay/{s.slug}
                </td>
                <td className="py-3.5 px-3 text-xs text-zinc-700">{s.title}</td>
                <td className="py-3.5 px-3 text-right font-mono text-xs tabular-nums whitespace-nowrap">
                  {formatKobo(s.amountKobo)}
                </td>
                <td className="py-3.5 px-3">
                  <span className="font-mono text-[11px] border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-zinc-700">
                    {s.feeBearer}
                  </span>
                </td>
                <td className="py-3.5 px-3 text-center font-mono text-xs text-zinc-600 tabular-nums">
                  {s.transactions}
                </td>
                <td className="py-3.5 pl-3 pr-5 text-right whitespace-nowrap">
                  <div className="inline-flex items-center gap-3">
                    <Link
                      href={`/pay/${s.slug}`}
                      target="_blank"
                      className="inline-flex items-center gap-1 text-xs font-medium text-zinc-900 hover:underline"
                    >
                      Open <ExternalLink className="h-3 w-3" />
                    </Link>
                    <form
                      action={async () => {
                        "use server";
                        await toggleOrderSlug(s.id, s.active);
                      }}
                    >
                      <button
                        type="submit"
                        className={`text-xs font-mono border px-2 py-0.5 ${
                          s.active
                            ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                            : "border-zinc-200 bg-zinc-100 text-zinc-500"
                        }`}
                      >
                        {s.active ? "ACTIVE" : "PAUSED"}
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
