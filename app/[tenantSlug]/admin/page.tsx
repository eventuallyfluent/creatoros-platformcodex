import Link from "next/link";
import { notFound } from "next/navigation";

import { SectionCard, TenantHeader, WorkspaceShell } from "@/components/shell";
import { getTenantBySlug } from "@/lib/repositories/tenants";

export default async function TenantAdminPage({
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
      <TenantHeader tenant={tenant} active="Overview" admin />
      <WorkspaceShell
        label="Tenant admin"
        title={`${tenant.name} operations`}
        description="A neutral operator workspace for catalog, reviews, imports, and storefront control."
        accent="tenant"
        sidebar={[
          { label: "Overview", href: `/${tenant.slug}/admin`, active: true },
          { label: "Catalog", href: `/${tenant.slug}/admin/catalog`, meta: String(tenant.courses.length) },
          { label: "Reviews", href: `/${tenant.slug}/admin/reviews`, meta: String(tenant.reviews.length) },
          { label: "Imports", href: `/${tenant.slug}/admin/imports` },
          { label: "Commerce", meta: String(tenant.orders.length) }
        ]}
      >
        <section className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-panel bg-[linear-gradient(135deg,#ffffff_0%,#eff6ff_100%)] p-6 shadow-panel">
            <p className="text-xs uppercase tracking-[0.2em] text-ember">Operator summary</p>
            <h2 className="mt-3 font-[var(--font-display)] text-4xl leading-tight text-ink">
              Built for one-person businesses that still need serious operational clarity.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate">
              The admin should feel like software for publishing, commerce, and support,
              not like a loose page-builder glued onto a course tool.
            </p>
          </div>
          <div className="rounded-panel border border-white/70 bg-white/82 p-6 shadow-panel">
            <p className="text-xs uppercase tracking-[0.2em] text-ember">Live posture</p>
            <div className="mt-5 space-y-3 text-sm text-slate">
              <div className="flex items-center justify-between border-t border-ink/10 pt-3">
                <span>Published courses</span>
                <span className="font-semibold text-ink">
                  {tenant.courses.filter((course) => course.publishState === "published").length}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-ink/10 pt-3">
                <span>Approved reviews</span>
                <span className="font-semibold text-ink">
                  {tenant.reviews.filter((review) => review.moderationState === "approved").length}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-ink/10 pt-3">
                <span>Pending payments</span>
                <span className="font-semibold text-ink">
                  {tenant.orders.filter((order) => order.paymentStatus === "pending").length}
                </span>
              </div>
            </div>
          </div>
        </section>

        <SectionCard
          title="Priority workspaces"
          description="The first tenant admin iteration should expose the few areas that matter most instead of flooding the operator with widgets."
        >
          <div className="grid gap-5 md:grid-cols-3">
            <article className="grid gap-4 border-t border-ink/10 pt-5">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-ember">Catalog</p>
                <h2 className="mt-2 text-2xl font-semibold text-ink">
                  Every course creates a sales page
                </h2>
              </div>
              <p className="text-sm leading-7 text-slate">
                Course data and public merchandising stay linked so the storefront
                cannot drift into contradictory states.
              </p>
              <Link
                href={`/${tenant.slug}/admin/catalog`}
                className="inline-flex w-fit rounded-full bg-ink px-5 py-2 text-sm font-semibold text-white"
              >
                Open catalog
              </Link>
            </article>
            <article className="grid gap-4 border-t border-ink/10 pt-5">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-ember">Reviews</p>
                <h2 className="mt-2 text-2xl font-semibold text-ink">
                  One moderated review bank
                </h2>
              </div>
              <p className="text-sm leading-7 text-slate">
                Reviews from course completion and sales pages converge into a
                reusable source of truth for social proof.
              </p>
              <Link
                href={`/${tenant.slug}/admin/reviews`}
                className="inline-flex w-fit rounded-full bg-ink px-5 py-2 text-sm font-semibold text-white"
              >
                Open reviews
              </Link>
            </article>
            <article className="grid gap-4 border-t border-ink/10 pt-5">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-ember">Migration</p>
                <h2 className="mt-2 text-2xl font-semibold text-ink">
                  Imports stay first-class
                </h2>
              </div>
              <p className="text-sm leading-7 text-slate">
                One-course-at-a-time migration, validation previews, and retry-safe
                execution belong in the main operator flow.
              </p>
              <Link
                href={`/${tenant.slug}/admin/imports`}
                className="inline-flex w-fit rounded-full bg-ink px-5 py-2 text-sm font-semibold text-white"
              >
                Open imports
              </Link>
            </article>
          </div>
        </SectionCard>
      </WorkspaceShell>
    </>
  );
}
