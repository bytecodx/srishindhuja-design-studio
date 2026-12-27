import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function cleanEnvUrl(raw?: string): string | undefined {
  if (!raw) return undefined;
  return raw.trim().replace(/^["']|["',]+$/g, "");
}

function createPrismaClient(): PrismaClient {
  const connectionString = cleanEnvUrl(process.env.DATABASE_URL);
  const log =
    process.env.NODE_ENV === "development"
      ? (["error", "warn"] as const)
      : (["error"] as const);

  if (connectionString) {
    const adapter = new PrismaPg({
      connectionString,
      ...(process.env.NODE_ENV === "production"
        ? {
            max: 5,
            maxUses: 1,
            idleTimeoutMillis: 10,
            connectionTimeoutMillis: 20000,
          }
        : {}),
    });
    return new PrismaClient({ adapter, log: [...log] });
  }

  return new PrismaClient({ log: [...log] });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
