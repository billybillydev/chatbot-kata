import { drizzle, type DrizzleD1Database } from "drizzle-orm/d1";
import * as schema from "$/db/schemas";

export class D1DBRepository {
  protected readonly db: DrizzleD1Database<typeof schema>;

  constructor(d1: D1Database) {
    this.db = drizzle(d1, { schema });
  }
}
