import "server-only";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

// Reuse a single client (and connection pool) across hot reloads in dev, and across Next.js's
// build-time module evaluation — otherwise each edit opens a fresh pool against Supabase's
// pooled Postgres until it's exhausted.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

// Lazy: constructing the adapter reads DATABASE_URL immediately, and Next.js evaluates this
// module (without runtime env vars) while collecting route data at build time. Deferring
// construction to first use keeps `next build` working without a database configured, matching
// every other integration in this app (see lib/email/resend.ts's getClient()).
export function getPrisma(): PrismaClient {
  if (globalForPrisma.prisma) {
    return globalForPrisma.prisma;
  }

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("Missing DATABASE_URL environment variable.");
  }

  const adapter = new PrismaPg({ connectionString });
  const client = new PrismaClient({ adapter });

  if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = client;
  }

  return client;
}
