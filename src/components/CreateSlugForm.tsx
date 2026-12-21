"use client";

import { useState } from "react";
import { createOrderSlug } from "@/app/dashboard/slugs/actions";
import { Plus } from "lucide-react";

export function CreateSlugForm({ defaultFeeBp }: { defaultFeeBp: number }) {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [amount, setAmount] = useState("15000");
  const [feeBearer, setFeeBearer] = useState<"MERCHANT" | "CUSTOMER">(
    "MERCHANT",
  );
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const parsedAmount = Number(amount) || 0;
  const fee = (parsedAmount * defaultFeeBp) / 10000;
  const customerPays =
    feeBearer === "CUSTOMER" ? parsedAmount + fee : parsedAmount;
  const merchantReceives =
    feeBearer === "MERCHANT" ? parsedAmount - fee : parsedAmount;

  const format = (val: number) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 2,
    }).format(val);

  async function handleSubmit(formData: FormData) {
    setError(null);
    setLoading(true);
    const res = await createOrderSlug(formData);
    setLoading(false);
    if (res?.error) {
      setError(res.error);
      return;
    }
    setTitle("");
    setSlug("");
    setAmount("15000");
  }

  return (
    <form action={handleSubmit} className="border border-zinc-200 bg-white p-6">
      <div className="mb-5 border-b border-zinc-200 pb-3">
        <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-zinc-900">
          Create Payment Link
        </h2>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-4">
          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Order / Item Title
            </label>
            <input
              name="title"
              required
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (!slug) {
                  setSlug(
                    e.target.value
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, "-")
                      .replace(/^-|-$/g, ""),
                  );
                }
              }}
              placeholder="e.g. Nike Dunk Low — Size 43"
              className="w-full border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-950 outline-none focus:border-zinc-950"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                URL Slug
              </label>
              <div className="flex border border-zinc-300 focus-within:border-zinc-950">
                <span className="bg-zinc-50 border-r border-zinc-200 px-2.5 py-2 font-mono text-xs text-zinc-500">
                  /pay/
                </span>
                <input
                  name="slug"
                  required
                  value={slug}
                  onChange={(e) => setSlug(e.target.value.toLowerCase())}
                  placeholder="dunk-low-43"
                  className="w-full px-2.5 py-2 font-mono text-xs text-zinc-950 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                Amount (NGN)
              </label>
              <input
                name="amountNaira"
                type="number"
                step="0.01"
                min="1"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full border border-zinc-300 bg-white px-3 py-2 font-mono text-sm text-zinc-950 tabular-nums outline-none focus:border-zinc-950"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Fee Bearer ({(defaultFeeBp / 100).toFixed(2)}% platform fee)
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setFeeBearer("MERCHANT")}
                className={`border px-3 py-2 text-xs font-medium transition-colors ${
                  feeBearer === "MERCHANT"
                    ? "border-zinc-950 bg-zinc-950 text-white"
                    : "border-zinc-300 bg-white text-zinc-700 hover:border-zinc-400"
                }`}
              >
                Merchant absorbs fee
              </button>
              <button
                type="button"
                onClick={() => setFeeBearer("CUSTOMER")}
                className={`border px-3 py-2 text-xs font-medium transition-colors ${
                  feeBearer === "CUSTOMER"
                    ? "border-zinc-950 bg-zinc-950 text-white"
                    : "border-zinc-300 bg-white text-zinc-700 hover:border-zinc-400"
                }`}
              >
                Customer pays fee
              </button>
            </div>
            <input type="hidden" name="feeBearer" value={feeBearer} />
          </div>
        </div>

        {/* Live Calculation Preview */}
        <div className="lg:col-span-5 border border-zinc-200 bg-zinc-50/70 p-4 flex flex-col justify-between">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mb-3">
              Live Split Preview
            </div>
            <dl className="space-y-2 text-xs">
              <div className="flex justify-between">
                <dt className="text-zinc-500">Customer pays</dt>
                <dd className="font-mono text-zinc-950 tabular-nums">
                  {format(customerPays)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-zinc-500">
                  Kleara fee ({(defaultFeeBp / 100).toFixed(2)}%)
                </dt>
                <dd className="font-mono text-zinc-600 tabular-nums">
                  − {format(fee)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-zinc-200 pt-2 font-medium">
                <dt className="text-zinc-950">Merchant net settlement</dt>
                <dd className="font-mono text-emerald-800 tabular-nums">
                  {format(merchantReceives)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-5">
            {error && (
              <p className="mb-2 text-xs text-red-700 bg-red-50 border border-red-200 px-2.5 py-1.5">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-1.5 bg-zinc-950 px-4 py-2.5 text-xs font-medium text-white hover:bg-zinc-800 disabled:opacity-50 transition-colors"
            >
              <Plus className="h-3.5 w-3.5" />
              {loading ? "Creating..." : "Generate Order Slug"}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
