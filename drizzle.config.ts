import { defineConfig } from "drizzle-kit";

export default defineConfig({
  casing: "snake_case",
  dbCredentials: {
    database: process.env.POSTGRES_DB!,
    host: "localhost",
    password: process.env.POSTGRES_PASSWORD,
    port: 5432,
    ssl: false,
    user: process.env.POSTGRES_USER,
  },
  dialect: "postgresql",
  out: "./drizzle",
  schema: "./src/db/schema.ts",
});
