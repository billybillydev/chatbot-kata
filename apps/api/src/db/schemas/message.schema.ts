import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const messageSchema = sqliteTable("messages", {
  id: integer().primaryKey({ autoIncrement: true }),
  content: text().notNull(),
  sender: text({ enum: ["user", "bot"] }).notNull(),
  createdAt: text("created_at")
    .notNull()
    .$defaultFn(() => new Date().toISOString()),
});

export type SelectMessage = typeof messageSchema.$inferSelect;
export type InsertMessage = typeof messageSchema.$inferInsert;
