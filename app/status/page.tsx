import Link from "next/link";

import { getEnvStatus } from "@/lib/env";

export default function StatusPage() {
  const env = getEnvStatus();

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-16">
      <div className="max-w-3xl space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-ember">
          Deployment status
        </p>
        <h1 className="font-[var(--font-display)] text-5xl leading-tight text-ink sm:text-6xl">
          CreatorOS runtime readiness
        </h1>
        <p className="text-lg leading-8 text-slate">
          This page shows whether the current environment is configured well enough
          for a serious Vercel preview or production deployment.
        </p>
      </div>

      <section className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-panel border border-white/70 bg-white/88 p-6 shadow-panel">
          <p className="text-xs uppercase tracking-[0.2em] text-sky-600">Current mode</p>
          <div className="mt-4 flex items-center gap-3">
            <div
              className={`h-3 w-3 rounded-full ${
                env.status === "ready" ? "bg-emerald-500" : "bg-amber-500"
              }`}
            />
            <p className="text-2xl font-semibold text-ink">{env.mode}</p>
          </div>
          <p className="mt-4 text-sm leading-7 text-slate">
            Status is <span className="font-semibold text-ink">{env.status}</span>. A degraded
            state means the app can still render, but it is not fully configured for a clean
            tenant-backed deployment.
          </p>
        </div>

        <div className="rounded-panel border border-white/70 bg-white/88 p-6 shadow-panel">
          <p className="text-xs uppercase tracking-[0.2em] text-sky-600">Environment checks</p>
          <div className="mt-5 space-y-3 text-sm text-slate">
            <div className="flex items-center justify-between border-t border-ink/10 pt-3">
              <span>Database configured</span>
              <span className="font-semibold text-ink">
                {env.hasDatabaseUrl ? "Yes" : "No"}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-ink/10 pt-3">
              <span>Missing variables</span>
              <span className="font-semibold text-ink">{env.missing.length}</span>
            </div>
            <div className="flex items-center justify-between border-t border-ink/10 pt-3">
              <span>Health endpoint</span>
              <Link href="/api/health" className="font-semibold text-ink underline underline-offset-4">
                /api/health
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8 rounded-panel border border-white/70 bg-white/88 p-6 shadow-panel">
        <p className="text-xs uppercase tracking-[0.2em] text-sky-600">Missing configuration</p>
        {env.missing.length ? (
          <div className="mt-4 space-y-3">
            {env.missing.map((key) => (
              <div
                key={key}
                className="rounded-[20px] border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
              >
                {key}
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-sm leading-7 text-slate">
            No required deployment variables are missing.
          </p>
        )}
      </section>
    </main>
  );
}
