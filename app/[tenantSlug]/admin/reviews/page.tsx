import { notFound } from "next/navigation";

import { SectionCard, TenantHeader, WorkspaceShell } from "@/components/shell";
import { getTenantBySlug } from "@/lib/repositories/tenants";

export default async function ReviewsAdminPage({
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
      <TenantHeader tenant={tenant} active="Reviews" admin />
      <WorkspaceShell
        label="Tenant admin"
        title="Review bank"
        description="A moderated review system that serves sales pages, homepage proof, and future placements from one tenant-owned source of truth."
        accent="tenant"
        sidebar={[
          { label: "Overview", href: `/${tenant.slug}/admin` },
          { label: "Catalog", href: `/${tenant.slug}/admin/catalog`, meta: String(tenant.courses.length) },
          { label: "Reviews", href: `/${tenant.slug}/admin/reviews`, active: true, meta: String(tenant.reviews.length) },
          { label: "Imports", href: `/${tenant.slug}/admin/imports` },
          { label: "Commerce", meta: String(tenant.orders.length) }
        ]}
      >
        <section className="grid gap-4 xl:grid-cols-3">
          <div className="rounded-panel bg-[linear-gradient(135deg,#ffffff_0%,#eff6ff_100%)] p-6 shadow-panel xl:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-ember">Review operations</p>
            <h2 className="mt-3 font-[var(--font-display)] text-4xl leading-tight text-ink">
              Social proof should be reusable, moderated, and attached to real products.
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate">
              Reviews from course completion and verified sales-page submissions belong
              in a single operator queue, not scattered across isolated page widgets.
            </p>
          </div>
          <div className="rounded-panel border border-white/70 bg-white/82 p-6 shadow-panel">
            <p className="text-xs uppercase tracking-[0.2em] text-ember">Queue summary</p>
            <div className="mt-5 space-y-3 text-sm text-slate">
              <div className="flex items-center justify-between border-t border-ink/10 pt-3">
                <span>Approved</span>
                <span className="font-semibold text-ink">
                  {tenant.reviews.filter((review) => review.moderationState === "approved").length}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-ink/10 pt-3">
                <span>Featured</span>
                <span className="font-semibold text-ink">
                  {tenant.reviews.filter((review) => review.featured).length}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-ink/10 pt-3">
                <span>Sources</span>
                <span className="font-semibold text-ink">2 active</span>
              </div>
            </div>
          </div>
        </section>

        <SectionCard
          title="Moderation queue"
          description="Each review needs clear product linkage, source, moderation state, and placement relevance."
        >
          <div className="space-y-4">
            {tenant.reviews.map((review) => (
              <article
                key={review.id}
                className="grid gap-4 border-t border-ink/10 py-5 lg:grid-cols-[1fr_220px_220px]"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-ember">
                    {review.source} / {review.moderationState}
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-ink">
                    {review.productSlug} / {review.displayName}
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-slate">
                    {review.body}
                  </p>
                </div>
                <div className="grid gap-2 text-sm text-slate">
                  <p>Rating: {review.rating}/5</p>
                  <p>Featured: {String(review.featured)}</p>
                  <p>Submitted: {review.submittedAt}</p>
                </div>
                <div className="grid gap-2 text-sm text-slate">
                  <p>Default sales-page placement: yes</p>
                  <p>Homepage eligible: {String(review.featured)}</p>
                  <p>Reviewer role: {review.role ?? "Verified student"}</p>
                </div>
              </article>
            ))}
          </div>
        </SectionCard>
      </WorkspaceShell>
    </>
  );
}
