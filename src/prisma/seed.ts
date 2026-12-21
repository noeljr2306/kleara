import { db } from "./db";
import bcrypt from "bcryptjs";

const { Workspace, User, OrderSlug, Transaction, AuditLog } = db.orm.public;

async function main() {
  const workspace = await Workspace.upsert({
    create: {
      name: "Kleara Demo Merchant",
      slug: "kleara-demo",
      currency: "NGN",
      defaultFeeBp: 100,
    },
    update: {},
    conflictOn: { slug: "kleara-demo" },
  });

  const passwordHash = await bcrypt.hash("kleara2026!", 10);

  await User.upsert({
    create: {
      email: "admin@kleara.app",
      name: "Noel Eruotor",
      passwordHash,
      role: "OWNER",
      workspaceId: workspace.id,
    },
    update: {},
    conflictOn: { email: "admin@kleara.app" },
  });

  const slug1 = await OrderSlug.upsert({
    create: {
      slug: "zara-drop-09",
      title: "Zara Apparel — Capsule Drop 09",
      amountKobo: BigInt(18500000),
      feeBearer: "MERCHANT",
      workspaceId: workspace.id,
    },
    update: {},
    conflictOn: { slug: "zara-drop-09" },
  });

  const slug2 = await OrderSlug.upsert({
    create: {
      slug: "nova-airpods-pro",
      title: "Nova Gadgets — AirPods Pro",
      amountKobo: BigInt(14000000),
      feeBearer: "MERCHANT",
      workspaceId: workspace.id,
    },
    update: {},
    conflictOn: { slug: "nova-airpods-pro" },
  });

  const tx1 = await Transaction.upsert({
    create: {
      reference: "KLR-2026-0841",
      bankName: "GTBank Transfer",
      senderName: "Chidi Okafor",
      grossKobo: BigInt(18500000),
      feeKobo: BigInt(185000),
      netKobo: BigInt(18315000),
      status: "CLEARED",
      confidence: 99.4,
      engineNote:
        "OCR text layer matches bank alert payload. Sender name and timestamp verified.",
      workspaceId: workspace.id,
      orderSlugId: slug1.id,
    },
    update: {},
    conflictOn: { reference: "KLR-2026-0841" },
  });

  const tx2 = await Transaction.upsert({
    create: {
      reference: "KLR-2026-0840",
      bankName: "Access Bank",
      senderName: "Unknown Sender",
      grossKobo: BigInt(14000000),
      feeKobo: BigInt(140000),
      netKobo: BigInt(0),
      status: "FLAGGED",
      confidence: 14.2,
      engineNote:
        "Held: Inconsistent font baseline on amount digits and stripped EXIF creation date.",
      workspaceId: workspace.id,
      orderSlugId: slug2.id,
    },
    update: {},
    conflictOn: { reference: "KLR-2026-0840" },
  });

  await AuditLog.createAll([
    {
      transactionId: tx1.id,
      actor: "SYSTEM_OCR",
      action: "RECEIPT_VERIFIED",
      detail: "Matched exact transfer amount and reference timestamp.",
    },
    {
      transactionId: tx2.id,
      actor: "SYSTEM_OCR",
      action: "ANOMALY_FLAGGED",
      detail: "Pixel-layer inconsistency detected around currency figures.",
    },
  ]);

  console.log("Seed complete.");
}

main()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });