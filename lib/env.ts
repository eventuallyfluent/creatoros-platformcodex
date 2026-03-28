const requiredServerEnv = [
  "DATABASE_URL",
  "NEXT_PUBLIC_APP_URL",
  "NEXT_PUBLIC_PLATFORM_DOMAIN",
  "PREVIEW_CUSTOMER_EMAIL"
] as const;

export type EnvStatus = {
  mode: string;
  missing: string[];
  hasDatabaseUrl: boolean;
  status: "ready" | "degraded";
};

export function getEnvStatus(): EnvStatus {
  const missing = requiredServerEnv.filter((key) => {
    const value = process.env[key];
    return !value || !String(value).trim();
  });

  return {
    mode: process.env.VERCEL_ENV ?? process.env.NODE_ENV ?? "development",
    missing,
    hasDatabaseUrl: Boolean(process.env.DATABASE_URL),
    status: missing.length === 0 ? "ready" : "degraded"
  };
}

