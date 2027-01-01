ALTER TABLE "clips" RENAME COLUMN "source_url" TO "asset_id";--> statement-breakpoint
ALTER TABLE "clips" ALTER COLUMN "asset_id" SET DATA TYPE uuid USING "asset_id"::uuid;--> statement-breakpoint
ALTER TABLE "clips" ADD CONSTRAINT "clips_asset_id_assests_id_fkey" FOREIGN KEY ("asset_id") REFERENCES "assests"("id") ON DELETE CASCADE;