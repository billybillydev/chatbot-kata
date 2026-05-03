import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const keywordResponseSchema = sqliteTable("keyword_responses", {
  id: integer().primaryKey({ autoIncrement: true }),
  keywords: text().notNull(), // JSON-encoded string[]
  response: text().notNull(),
});

export type SelectKeywordResponse = typeof keywordResponseSchema.$inferSelect;
export type InsertKeywordResponse = typeof keywordResponseSchema.$inferInsert;
