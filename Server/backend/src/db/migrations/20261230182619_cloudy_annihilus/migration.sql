CREATE TABLE "clips" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"project_id" uuid NOT NULL,
	"title" text DEFAULT 'Untitled Clip' NOT NULL,
	"type" text NOT NULL,
	"source_url" text,
	"track_index" integer DEFAULT 0 NOT NULL,
	"start_time" real DEFAULT 0 NOT NULL,
	"duration" real NOT NULL,
	"trim_start" real DEFAULT 0 NOT NULL,
	"trim_end" real,
	"transform" jsonb,
	"volume" real DEFAULT 1 NOT NULL,
	"playback_rate" real DEFAULT 1 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "clips" ADD CONSTRAINT "clips_project_id_projectTable_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projectTable"("id") ON DELETE CASCADE;