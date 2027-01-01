CREATE TABLE "assests" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"project_id" uuid NOT NULL,
	"type" text NOT NULL,
	"name" text NOT NULL,
	"storageKey" text NOT NULL UNIQUE,
	"mimeType" varchar(120) NOT NULL,
	"size_bytes" bigint NOT NULL,
	"duration_ms" integer,
	"status" text NOT NULL,
	"createdAt" timestamp DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "assests" ADD CONSTRAINT "assests_project_id_projectTable_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projectTable"("id") ON DELETE CASCADE;