import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { calculateFeeSplit, formatKobo } from "@/lib/money";
import { KlearaLogo } from "@/components/KlearaLogo";
import { CheckoutProofForm } from "@/components/CheckoutProofForm";

export const dynamic = "force-dynamic";

export default async function PublicCheckoutPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const orderSlug = await prisma.orderSlug.findUnique({
    where: { slug },
    include: { workspace: true },
  });

  if (!orderSlug) {
    notFound();
  }

  const split = calculateFeeSplit(
    orderSlug.amountKobo,
    orderSlug.workspace.defaultFeeBp,
    orderSlug.feeBearer,
  );

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md border border-zinc-200 bg-white">
        {/* Header */}
        <div className="border-b border-zinc-200 px-6 py-4 flex items-center justify-between bg-zinc-50/60">
          <div className="flex items-center gap-2">
            <KlearaLogo className="h-4 w-4" />
            <span className="text-xs font-semibold tracking-tight text-zinc-950">
              Kleara Checkout
            </span>
          </div>
          <span className="font-mono text-[11px] text-zinc-500">
            /pay/{orderSlug.slug}
          </span>
        </div>

        {/* Order Details */}
        <div className="p-6 space-y-6">
          <div>
            <div className="text-xs text-zinc-500">
              {orderSlug.workspace.name}
            </div>
            <h1 className="mt-1 text-lg font-semibold tracking-tight text-zinc-950">
              {orderSlug.title}
            </h1>
          </div>

          <dl className="border-t border-b border-zinc-200 py-4 space-y-2 text-xs">
            <div className="flex justify-between">
              <dt className="text-zinc-500">Subtotal</dt>
              <dd className="font-mono text-zinc-900 tabular-nums">
                {formatKobo(orderSlug.amountKobo)}
              </dd>
            </div>
            {orderSlug.feeBearer === "CUSTOMER" && (
              <div className="flex justify-between">
                <dt className="text-zinc-500">Processing fee</dt>
                <dd className="font-mono text-zinc-600 tabular-nums">
                  {formatKobo(split.feeKobo)}
                </dd>
              </div>
            )}
            <div className="flex justify-between pt-2 border-t border-zinc-100 text-sm font-semibold">
              <dt className="text-zinc-950">Total to transfer</dt>
              <dd className="font-mono text-zinc-950 tabular-nums">
                {formatKobo(split.grossKobo)}
              </dd>
            </div>
          </dl>

          {orderSlug.active ? (
            <CheckoutProofForm orderSlugId={orderSlug.id} />
          ) : (
            <div className="border border-zinc-200 bg-zinc-50 p-4 text-xs text-zinc-600">
              This payment link is currently paused by the merchant.
            </div>
          )}
        </div>
      </div>

      <p className="mt-4 font-mono text-[11px] text-zinc-400">
        Verified ledger infrastructure · Kleara
      </p>
    </div>
  );
}
