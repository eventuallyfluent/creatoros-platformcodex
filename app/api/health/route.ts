import { NextResponse } from "next/server";

import { getEnvStatus } from "@/lib/env";

export async function GET() {
  const env = getEnvStatus();

  return NextResponse.json({
    status: env.status,
    mode: env.mode,
    runtime: "nextjs",
    checks: {
      environment: env.missing.length === 0 ? "pass" : "fail",
      databaseConfigured: env.hasDatabaseUrl ? "pass" : "fail",
      previewIdentityConfigured: env.missing.includes("PREVIEW_CUSTOMER_EMAIL") ? "fail" : "pass"
    },
    missing: env.missing,
    timestamp: new Date().toISOString()
  });
}

