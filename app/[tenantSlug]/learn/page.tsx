import Link from "next/link";
import { notFound } from "next/navigation";

import { SectionCard, TenantHeader, WorkspaceShell } from "@/components/shell";
import { getTenantBySlug } from "@/lib/repositories/tenants";

export default async function StudentDashboard({
  params
}: {
  params: Promise<{ tenantSlug: string }>;
}) {
  const { tenantSlug } = await params;
  const tenant = await getTenantBySlug(tenantSlug);

  if (!tenant) {
    notFound();
  }

  return (
    <>
      <TenantHeader tenant={tenant} active="Student" />
      <WorkspaceShell
        label="Student workspace"
        title="Learning dashboard"
        description="A calm, focused workspace for progress, access state, and billing visibility."
        accent="student"
        sidebar={[
          { label: "Dashboard", href: `/${tenant.slug}/learn`, active: true },
          { label: "Library", meta: String(tenant.enrollments.length) },
          { label: "Continue learning", meta: "2 active" },
          { label: "Billing", meta: String(tenant.orders.length) },
          { label: "Account" }
        ]}
      >
        <section className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-panel bg-[linear-gradient(135deg,#0f172a_0%,#1e293b_100%)] px-6 py-7 text-white shadow-panel">
            <p className="text-xs uppercase tracking-[0.2em] text-white/50">Continue learning</p>
            <h2 className="mt-3 font-[var(--font-display)] text-4xl leading-tight">
              Resume where you left off without hunting through the catalog.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75">
              Entitlements, active progress, and unresolved payment states should stay
              visible to the student instead of being buried behind support tickets.
            </p>
          </div>
          <div className="rounded-panel border border-white/70 bg-white/82 p-6 shadow-panel">
            <p className="text-xs uppercase tracking-[0.2em] text-sky-600">Account state</p>
            <div className="mt-5 space-y-3 text-sm text-slate">
              <div className="flex items-center justify-between border-t border-ink/10 pt-3">
                <span>Active entitlements</span>
                <span className="font-semibold text-ink">
                  {tenant.enrollments.filter((entry) => entry.entitlementStatus === "active").length}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-ink/10 pt-3">
                <span>Pending payment issues</span>
                <span className="font-semibold text-ink">
                  {tenant.orders.filter((order) => order.paymentStatus === "pending").length}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-ink/10 pt-3">
                <span>Completed courses</span>
                <span className="font-semibold text-ink">
                  {tenant.enrollments.filter((entry) => entry.progressPercent === 100).length}
                </span>
              </div>
            </div>
          </div>
        </section>

        <SectionCard
          title="Continue learning"
          description="The primary student surface should orient instantly: product, progress, current lesson, and next action."
        >
          <div className="grid gap-4 md:grid-cols-2">
            {tenant.enrollments.map((enrollment) => (
              <article key={enrollment.id} className="grid gap-4 border-t border-ink/10 pt-5">
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase tracking-[0.18em] text-sky-600">
                    {enrollment.entitlementStatus}
                  </p>
                  <p className="text-sm font-medium text-slate">
                    {enrollment.progressPercent}%
                  </p>
                </div>
                <div>
                  <h2 className="text-2xl font-semibold text-ink">{enrollment.productSlug}</h2>
                  <p className="mt-2 text-sm leading-7 text-slate">
                    Current lesson: {enrollment.currentLessonTitle}
                  </p>
                </div>
                <Link
                  href={`/${tenant.slug}/learn/courses/${enrollment.productSlug}`}
                  className="inline-flex w-fit rounded-full bg-ink px-5 py-2 text-sm font-semibold text-white"
                >
                  Resume
                </Link>
              </article>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="Billing and access state"
          description="Operational issues should be explicit. Students need to understand whether a delay is payment-related, entitlement-related, or resolved."
        >
          <div className="space-y-3">
            {tenant.orders.map((order) => (
              <div
                key={order.id}
                className="grid gap-2 border-t border-ink/10 py-4 md:grid-cols-[1fr_auto_auto]"
              >
                <div>
                  <p className="font-semibold text-ink">{order.productSlug}</p>
                  <p className="text-sm text-slate">{order.createdAt}</p>
                </div>
                <p className="text-sm text-slate">
                  {order.currency} {order.amount}
                </p>
                <p className="text-sm font-medium text-ink">{order.paymentStatus}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </WorkspaceShell>
    </>
  );
}
