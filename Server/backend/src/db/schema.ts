import {
  integer,
  pgTable,
  varchar,
  timestamp,
  uuid,
  boolean,
  text,
  real,
  jsonb,
  bigint,
} from "drizzle-orm/pg-core";
export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  username: varchar("username", { length: 30 }).notNull().unique(),
  passwordHash: varchar("password_hash", { length: 225 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const refreshTokens = pgTable("refreshTokens", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => usersTable.id, { onDelete: "cascade" }),
  tokenHash: text("token_hash").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  revoked: boolean("revoked").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const projectTable = pgTable("projectTable", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => usersTable.id, { onDelete: "cascade" }),
  title: text("title").notNull().default("Untitled Project"),
  width: integer("width").notNull().default(1920),
  height: integer("height").notNull().default(1080),
  fps: integer("fps").notNull().default(30),
  durationMs: integer("duration_ms").notNull().default(0),
  thumbnailUrl: text("thumbnail_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type ClipType = "video" | "audio" | "image" | "text";

export interface ClipTransform {
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  opacity: number;
}

export const clips = pgTable("clips", {
  id: uuid("id").defaultRandom().primaryKey(),
  projectId: uuid("project_id")
    .notNull()
    .references(() => projectTable.id, { onDelete: "cascade" }),

  title: text("title").notNull().default("Untitled Clip"),
  type: text("type").$type<ClipType>().notNull(),
  assetId: uuid("asset_id").references(() => assets.id, {
    onDelete: "cascade",
  }), // Nullable by default

  // Timeline coordinates in ms
  trackIndex: integer("track_index").notNull().default(0),
  startTime: real("start_time").notNull().default(0),
  duration: real("duration").notNull(),
  trimStart: real("trim_start").notNull().default(0),
  trimEnd: real("trim_end"), // Nullable / optional by default

  // styling / transforms stored as JSONB
  transform: jsonb("transform").$type<ClipTransform>(),

  volume: real("volume").notNull().default(1.0),
  playbackRate: real("playback_rate").notNull().default(1.0),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type AssetStatus = "uploading" | "ready" | "failed";

export const assets = pgTable("assests", {
  id: uuid("id").defaultRandom().primaryKey(),
  projectId: uuid("project_id")
    .notNull()
    .references(() => projectTable.id, { onDelete: "cascade" }),
  type: text("type").$type<ClipType>().notNull(),
  name: text().notNull(),
  storageKey: text().notNull().unique(),
  mimeType: varchar({ length: 120 }).notNull(),
  sizeBytes: bigint("size_bytes", { mode: "number" }).notNull(),
  durationMs: integer("duration_ms"),
  status: text("status").$type<AssetStatus>().notNull(),
  createdAt: timestamp().defaultNow(),
});
