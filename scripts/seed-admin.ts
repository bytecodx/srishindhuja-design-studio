import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/lib/auth";

if (typeof process.loadEnvFile === "function") {
  try {
    process.loadEnvFile(".env");
  } catch {
    // Rely on process.env when .env file is absent (e.g. CI/Netlify)
  }
}

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD?.trim();

  if (!adminEmail || !adminPassword) {
    throw new Error(
      "ADMIN_EMAIL and ADMIN_PASSWORD environment variables must be set."
    );
  }

  if (adminPassword.length < 12) {
    throw new Error("ADMIN_PASSWORD must be at least 12 characters long.");
  }

  const existing = await prisma.user.findUnique({
    where: { email: adminEmail },
    select: { id: true },
  });

  if (existing) {
    console.log("Admin account already exists. Aborting without changes.");
    return;
  }

  await prisma.user.create({
    data: {
      name: "Studio Admin",
      email: adminEmail,
      phone: "",
      passwordHash: hashPassword(adminPassword),
      role: "ADMIN",
    },
    select: { id: true },
  });

  console.log("Studio Admin account created successfully.");
}

main()
  .catch((err) => {
    console.error(
      err instanceof Error ? err.message : "Failed to create admin account."
    );
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
