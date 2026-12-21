"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/prisma/db";
import { calculateFeeSplit } from "@/lib/money";
const { Workspace, OrderSlug, Transaction, AuditLog } = db.orm.public;
const createSlugSchema = z.object({
  title: z.string().min(2, "Title is required").max(120),
  slug: z
    .string()
    .min(2, "Slug is required")
    .max(60)
    .regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers, and hyphens only"),
  amountNaira: z.coerce.number().positive("Amount must be greater than 0"),
  feeBearer: z.enum(["MERCHANT", "CUSTOMER"]),
});

export async function createOrderSlug(formData: FormData) {
  const parsed = createSlugSchema.safeParse({
    title: formData.get("title"),
    slug: String(formData.get("slug") ?? "")
      .trim()
      .toLowerCase(),
    amountNaira: formData.get("amountNaira"),
    feeBearer: formData.get("feeBearer"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const workspace = await Workspace.first();
  if (!workspace) {
    return { error: "No workspace found. Run the seed script first." };
  }

  const existing = await OrderSlug.where({ slug: parsed.data.slug }).first();
  if (existing) {
    return { error: `The slug "/pay/${parsed.data.slug}" is already taken.` };
  }

  const amountKobo = BigInt(Math.round(parsed.data.amountNaira * 100));

  await OrderSlug.create({
    title: parsed.data.title,
    slug: parsed.data.slug,
    amountKobo,
    feeBearer: parsed.data.feeBearer,
    workspaceId: workspace.id,
  });

  revalidatePath("/dashboard/slugs");
  return { success: true };
}

export async function toggleOrderSlug(id: string, active: boolean) {
  await OrderSlug.where({ id }).updateFirst({ active: !active });
  revalidatePath("/dashboard/slugs");
}

const submitProofSchema = z.object({
  orderSlugId: z.string().min(1),
  bankName: z.string().min(2, "Bank name is required"),
  senderName: z.string().min(2, "Sender name is required"),
});

export async function submitPaymentProof(formData: FormData) {
  const parsed = submitProofSchema.safeParse({
    orderSlugId: formData.get("orderSlugId"),
    bankName: formData.get("bankName"),
    senderName: formData.get("senderName"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const orderSlug = await OrderSlug.where({ id: parsed.data.orderSlugId })
    .include("workspace")
    .first();

  if (!orderSlug || !orderSlug.active) {
    return { error: "This payment link is no longer active." };
  }

  const split = calculateFeeSplit(
    orderSlug.amountKobo,
    orderSlug.workspace.defaultFeeBp,
    orderSlug.feeBearer,
  );

  const reference = `KLR-${new Date().getFullYear()}-${Math.floor(
    1000 + Math.random() * 9000,
  )}`;

  const tx = await Transaction.create({
    reference,
    bankName: parsed.data.bankName,
    senderName: parsed.data.senderName,
    grossKobo: split.grossKobo,
    feeKobo: split.feeKobo,
    netKobo: split.netKobo,
    status: "PENDING",
    engineNote: "Proof submitted by customer. Awaiting OCR & anomaly scan.",
    workspaceId: orderSlug.workspaceId,
    orderSlugId: orderSlug.id,
  });

  await AuditLog.create({
    transactionId: tx.id,
    actor: "CUSTOMER_CHECKOUT",
    action: "PROOF_SUBMITTED",
    detail: `Transfer reported from ${parsed.data.senderName} (${parsed.data.bankName}).`,
  });

  revalidatePath("/dashboard");
  return { success: true, reference };
}
