-- AlterTable: how each enquiry found us. Null on enquiries made before this was added.
ALTER TABLE "leads" ADD COLUMN "source" TEXT,
ADD COLUMN "landing_page" TEXT;

-- CreateTable: daily totals only, nothing about an individual visitor.
CREATE TABLE "site_stats" (
    "day" DATE NOT NULL,
    "page" TEXT NOT NULL,
    "source" TEXT NOT NULL,
    "visits" INTEGER NOT NULL DEFAULT 0,
    "views" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "site_stats_pkey" PRIMARY KEY ("day", "page", "source")
);

-- Supabase also serves the public schema over its own web API. Row Level Security with no
-- policies closes that door; the app connects as the table owner, which RLS doesn't restrict.
ALTER TABLE "site_stats" ENABLE ROW LEVEL SECURITY;
