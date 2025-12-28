import { sql } from "drizzle-orm";
import { reset } from "drizzle-seed";

import { db } from "../src/db/client";
import * as schema from "../src/db/schema";

async function main() {
  await reset(db, schema);

  const entities = [
    ["My first post", "my-first-post"],
    ["My second post", "my-second-post"],
  ];

  await db.execute(sql`
    WITH
    "input" ("title", "slug") AS (
      VALUES
        ${sql.join(entities, sql`, `)}
    ),
    "new" AS (
      INSERT INTO ${schema.entities} ("slug")
      SELECT "slug"
      FROM "input"
      RETURNING "id", "slug"
    )
    INSERT INTO ${schema.posts} ("id", "title")
    SELECT "new"."id", "input"."title"
    FROM "new"
    JOIN "input" USING ("slug");
  `);

  console.log(
    await Promise.all([db.select().from(schema.entities), db.select().from(schema.posts)]),
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => {
    db.$client.end().catch((error) => {
      console.error(error);
      process.exitCode = 1;
    });
  });
