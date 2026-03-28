import Link from "next/link";

import { PlatformHeader, SectionCard, WorkspaceShell } from "@/components/shell";
import { getEnvStatus } from "@/lib/env";
import { listTenants } from "@/lib/repositories/tenants";

export default async function PlatformAdminPage() {
  const tenants = await listTenants();
  const env = getEnvStatus();

  return (
    <>
      <PlatformHeader />
      <WorkspaceShell
        label="CreatorOS platform"
        title="Control plane"
        description="Neutral platform infrastructure for tenant health, support, commercial oversight, and operational visibility."
        accent="platform"
        sidebar={[
          { label: "Tenants", href: "/platform", active: true, meta: String(tenants.length) },
          { label: "Commercial", meta: "GMV" },
          { label: "Support", meta: "Ops" },
          { label: "Webhook health" },
          { label: "Security" }
        ]}
      >
        <section className="grid gap-4 xl:grid-cols-3">
          <div className="rounded-panel bg-[linear-gradient(135deg,#0f172a_0%,#111827_100%)] p-6 text-white shadow-panel xl:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-emerald-300/70">
              Platform separation
            </p>
            <h2 className="mt-3 font-[var(--font-display)] text-4xl leading-tight">
              Tenant branding stays in tenant space. CreatorOS control stays neutral.
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/72">
              This control plane is where support, auditability, tenant oversight,
              and operational safety live. It should not inherit the visual identity
              of Perseus or any future tenant.
            </p>
          </div>
          <div className="rounded-panel border border-white/70 bg-white/82 p-6 shadow-panel">
            <p className="text-xs uppercase tracking-[0.2em] text-emerald-600">Fleet view</p>
            <div className="mt-5 space-y-3 text-sm text-slate">
              <div className="flex items-center justify-between border-t border-ink/10 pt-3">
                <span>Tenants</span>
                <span className="font-semibold text-ink">{tenants.length}</span>
              </div>
              <div className="flex items-center justify-between border-t border-ink/10 pt-3">
                <span>Total courses</span>
                <span className="font-semibold text-ink">
                  {tenants.reduce((sum, tenant) => sum + tenant.courses.length, 0)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-ink/10 pt-3">
                <span>Review-bank entries</span>
                <span className="font-semibold text-ink">
                  {tenants.reduce((sum, tenant) => sum + tenant.reviews.length, 0)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-ink/10 pt-3">
                <span>Deployment status</span>
                <span className="font-semibold text-ink">{env.status}</span>
              </div>
            </div>
            <Link
              href="/status"
              className="mt-5 inline-flex rounded-full border border-ink/10 px-4 py-2 text-sm font-semibold text-ink transition hover:bg-sand"
            >
              Open runtime checks
            </Link>
          </div>
        </section>

        <SectionCard
          title="Tenant oversight"
          description="The platform layer cares about health, support, flags, and operational posture across the tenant fleet."
        >
          <div className="space-y-4">
            {tenants.map((tenant) => (
              <div key={tenant.id} className="grid gap-4 border-t border-ink/10 py-4 md:grid-cols-[1.1fr_0.9fr_auto] md:items-start">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-emerald-600">
                    Tenant
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-ink">{tenant.name}</h2>
                  <p className="mt-3 text-sm leading-7 text-slate">{tenant.description}</p>
                </div>
                <div className="grid gap-2 text-sm text-slate">
                  <p>Slug: {tenant.slug}</p>
                  <p>Flags: {tenant.platformFlags.join(", ")}</p>
                  <p>Courses: {tenant.courses.length}</p>
                  <p>Reviews: {tenant.reviews.length}</p>
                </div>
                <div className="rounded-2xl bg-sand px-4 py-3 text-sm font-medium text-ink">
                  Healthy
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </WorkspaceShell>
    </>
  );
}
