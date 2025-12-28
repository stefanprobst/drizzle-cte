import { drizzle } from "drizzle-orm/node-postgres";

import { relations } from "./relations";

export const db = drizzle({
  casing: "snake_case",
  connection: {
    database: process.env.POSTGRES_DB,
    host: "localhost",
    password: process.env.POSTGRES_PASSWORD,
    port: 5432,
    user: process.env.POSTGRES_USER,
  },
  logger: true,
  relations,
});
