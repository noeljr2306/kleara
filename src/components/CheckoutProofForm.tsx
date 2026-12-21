"use client";

import { useState } from "react";
import { submitPaymentProof } from "@/app/dashboard/slugs/actions";
import { Check, ArrowRight } from "lucide-react";

export function CheckoutProofForm({ orderSlugId }: { orderSlugId: string }) {
  const [bankName, setBankName] = useState("");
  const [senderName, setSenderName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setError(null);
    setLoading(true);
    const res = await submitPaymentProof(formData);
    setLoading(false);
    if (res?.error) {
      setError(res.error);
      return;
    }
    if (res?.reference) {
      setReference(res.reference);
    }
  }

  if (reference) {
    return (
      <div className="border border-emerald-200 bg-emerald-50 p-5 text-emerald-900">
        <div className="flex items-center gap-2 font-medium text-sm">
          <Check className="h-4 w-4 stroke-[2.5]" />
          Transfer proof submitted
        </div>
        <p className="mt-2 text-xs leading-relaxed text-emerald-800">
          Your payment reference is{" "}
          <span className="font-mono font-semibold">{reference}</span>. The
          merchant&apos;s ledger has logged this as{" "}
          <span className="font-mono">PENDING</span> for verification.
        </p>
      </div>
    );
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      <input type="hidden" name="orderSlugId" value={orderSlugId} />

      <div>
        <label className="block text-xs font-medium text-zinc-700 mb-1.5">
          Sending Bank
        </label>
        <input
          name="bankName"
          required
          value={bankName}
          onChange={(e) => setBankName(e.target.value)}
          placeholder="e.g. GTBank, Access Bank, OPay"
          className="w-full border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-950 outline-none focus:border-zinc-950"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-zinc-700 mb-1.5">
          Account Sender Name
        </label>
        <input
          name="senderName"
          required
          value={senderName}
          onChange={(e) => setSenderName(e.target.value)}
          placeholder="Full name on sending account"
          className="w-full border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-950 outline-none focus:border-zinc-950"
        />
      </div>

      {error && (
        <p className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full inline-flex items-center justify-center gap-2 bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50 transition-colors"
      >
        {loading ? "Logging transfer..." : "I have made this transfer"}
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
