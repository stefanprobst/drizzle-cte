import { sql } from "drizzle-orm";
import * as p from "drizzle-orm/pg-core";

export const entities = p.pgTable("entities", {
  id: p.uuid("id").default(sql`uuidv7()`).primaryKey(),
  slug: p.text("slug").notNull(),
});

export const posts = p.pgTable("posts", {
  id: p
    .uuid("id")
    .default(sql`uuidv7()`)
    .primaryKey()
    .references(() => entities.id),
  title: p.text("title").notNull(),
});
