import mysql, { type Pool, type PoolOptions } from "mysql2/promise";
import { drizzle } from "drizzle-orm/mysql2";
import * as schema from "./schema";

function buildPoolOptions(): PoolOptions {
  const common: PoolOptions = {
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    enableKeepAlive: true,
    charset: "utf8mb4",
  };

  const url = process.env.DATABASE_URL?.trim();
  if (url && (url.startsWith("mysql://") || url.startsWith("mysql2://"))) {
    return {
      ...common,
      uri: url.replace(/^mysql2:\/\//, "mysql://"),
    };
  }

  return {
    ...common,
    host: process.env.DB_HOST?.trim() || "127.0.0.1",
    port: Number.parseInt(process.env.DB_PORT?.trim() || "3306", 10) || 3306,
    user: process.env.DB_USER?.trim() || undefined,
    password: process.env.DB_PASSWORD || undefined,
    database: process.env.DB_NAME?.trim() || undefined,
  };
}

const globalForDb = globalThis as unknown as {
  __athaniMysqlPool?: Pool;
};

export function hasDatabaseConfig(): boolean {
  const url = process.env.DATABASE_URL?.trim();
  if (url && (url.startsWith("mysql://") || url.startsWith("mysql2://"))) {
    return true;
  }
  return Boolean(process.env.DB_HOST?.trim() && process.env.DB_NAME?.trim());
}

export const pool: Pool =
  globalForDb.__athaniMysqlPool ?? mysql.createPool(buildPoolOptions());

if (process.env.NODE_ENV !== "production") {
  globalForDb.__athaniMysqlPool = pool;
}

export const db = drizzle(pool, { schema, mode: "default" });
