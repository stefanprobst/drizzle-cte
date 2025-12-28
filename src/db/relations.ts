import * as schema from "./schema";
import { defineRelations } from "drizzle-orm";

export const relations = defineRelations(schema, (r) => ({
  posts: {
    entity: r.one.entities({
      from: r.posts.id,
      to: r.entities.id,
    }),
  },
}));
