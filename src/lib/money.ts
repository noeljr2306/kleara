export type FeeBearer = "MERCHANT" | "CUSTOMER";

export interface FeeSplit {
  grossKobo: bigint;
  feeKobo: bigint;
  netKobo: bigint;
}

/**
 * Formats a kobo amount (bigint) into a clean Nigerian Naira display string.
 * Example: 18500000n -> "₦185,000.00"
 */
export function formatKobo(kobo: bigint | number): string {
  const amount = Number(kobo) / 100;
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Calculates the gross, fee, and net settlement amounts in kobo using basis points (bp).
 * 100 bp = 1.00%
 *
 * - MERCHANT bearer: fee is deducted from the order amount (customer pays base amount).
 * - CUSTOMER bearer: fee is added on top of the order amount (merchant receives full base amount).
 */
export function calculateFeeSplit(
  baseAmountKobo: bigint,
  feeBp: number,
  feeBearer: FeeBearer
): FeeSplit {
  const bp = BigInt(feeBp);
  const feeKobo = (baseAmountKobo * bp) / BigInt(10000);

  if (feeBearer === "CUSTOMER") {
    return {
      grossKobo: baseAmountKobo + feeKobo,
      feeKobo,
      netKobo: baseAmountKobo,
    };
  }

  return {
    grossKobo: baseAmountKobo,
    feeKobo,
    netKobo: baseAmountKobo - feeKobo,
  };
}