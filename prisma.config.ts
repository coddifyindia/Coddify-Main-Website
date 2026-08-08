import { config } from "dotenv";
import { defineConfig } from "prisma/config";

// The Prisma CLI runs outside Next.js, so it doesn't get .env for free — load it here.
config();

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // Migrate needs a direct (non-pooled) connection — PgBouncer's transaction mode doesn't
    // support the advisory locks and prepared statements migrations rely on.
    url: process.env.DIRECT_URL,
  },
});
