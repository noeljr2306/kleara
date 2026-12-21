"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { calculateFeeSplit } from "@/lib/money";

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

  const workspace = await prisma.workspace.findFirst();
  if (!workspace) {
    return { error: "No workspace found. Run prisma seed first." };
  }

  const existing = await prisma.orderSlug.findUnique({
    where: { slug: parsed.data.slug },
  });
  if (existing) {
    return { error: `The slug "/pay/${parsed.data.slug}" is already taken.` };
  }

  const amountKobo = BigInt(Math.round(parsed.data.amountNaira * 100));

  await prisma.orderSlug.create({
    data: {
      title: parsed.data.title,
      slug: parsed.data.slug,
      amountKobo,
      feeBearer: parsed.data.feeBearer,
      workspaceId: workspace.id,
    },
  });

  revalidatePath("/dashboard/slugs");
  return { success: true };
}

export async function toggleOrderSlug(id: string, active: boolean) {
  await prisma.orderSlug.update({
    where: { id },
    data: { active: !active },
  });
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

  const orderSlug = await prisma.orderSlug.findUnique({
    where: { id: parsed.data.orderSlugId },
    include: { workspace: true },
  });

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

  const tx = await prisma.transaction.create({
    data: {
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
    },
  });

  await prisma.auditLog.create({
    data: {
      transactionId: tx.id,
      actor: "CUSTOMER_CHECKOUT",
      action: "PROOF_SUBMITTED",
      detail: `Transfer reported from ${parsed.data.senderName} (${parsed.data.bankName}).`,
    },
  });

  revalidatePath("/dashboard");
  return { success: true, reference };
}
