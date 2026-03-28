import { PrismaClient } from "@prisma/client";

declare global {
  // eslint-disable-next-line no-var
  var __creatoros_prisma__: PrismaClient | undefined;
}

export const hasDatabaseUrl = Boolean(process.env.DATABASE_URL);

export const db =
  global.__creatoros_prisma__ ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"]
  });

if (process.env.NODE_ENV !== "production") {
  global.__creatoros_prisma__ = db;
}
