import { integer, pgTable, varchar, timestamp, uuid, boolean, text, } from "drizzle-orm/pg-core";
export const usersTable = pgTable("users", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: varchar({ length: 255 }).notNull(),
    email: varchar({ length: 255 }).notNull().unique(),
    username: varchar("username", { length: 30 }).notNull().unique(),
    passwordHash: varchar("password_hash", { length: 225 }).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});
export const refreshTokens = pgTable("refresh_tokens", {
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
