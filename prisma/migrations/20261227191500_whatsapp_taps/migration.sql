-- AlterTable: how often the WhatsApp links were tapped, by page and source.
ALTER TABLE "site_stats" ADD COLUMN "whatsapp" INTEGER NOT NULL DEFAULT 0;
