import { notFound } from "next/navigation";

import { SectionCard, TenantHeader, WorkspaceShell } from "@/components/shell";
import { getTenantBySlug } from "@/lib/repositories/tenants";

export default async function CatalogAdminPage({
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
      <TenantHeader tenant={tenant} active="Catalog" admin />
      <WorkspaceShell
        label="Tenant admin"
        title="Catalog"
        description="Courses, collection membership, visibility, and canonical sales-page routing should be visible in one operator surface."
        accent="tenant"
        sidebar={[
          { label: "Overview", href: `/${tenant.slug}/admin` },
          { label: "Catalog", href: `/${tenant.slug}/admin/catalog`, active: true, meta: String(tenant.courses.length) },
          { label: "Reviews", href: `/${tenant.slug}/admin/reviews`, meta: String(tenant.reviews.length) },
          { label: "Imports", href: `/${tenant.slug}/admin/imports` },
          { label: "Commerce", meta: String(tenant.orders.length) }
        ]}
      >
        <section className="grid gap-4 xl:grid-cols-3">
          <div className="rounded-panel bg-[linear-gradient(135deg,#ffffff_0%,#eff6ff_100%)] p-6 shadow-panel xl:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-ember">Catalog posture</p>
            <h2 className="mt-3 font-[var(--font-display)] text-4xl leading-tight text-ink">
              Product structure and storefront discoverability need to be legible at a glance.
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate">
              Weak course platforms bury the logic behind what is visible, what is
              sellable, and what belongs to collections. This view should make those
              states obvious.
            </p>
          </div>
          <div className="rounded-panel border border-white/70 bg-white/82 p-6 shadow-panel">
            <p className="text-xs uppercase tracking-[0.2em] text-ember">Live summary</p>
            <div className="mt-5 space-y-3 text-sm text-slate">
              <div className="flex items-center justify-between border-t border-ink/10 pt-3">
                <span>Published</span>
                <span className="font-semibold text-ink">
                  {tenant.courses.filter((course) => course.publishState === "published").length}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-ink/10 pt-3">
                <span>Catalog visible</span>
                <span className="font-semibold text-ink">
                  {tenant.courses.filter((course) => course.catalogVisible).length}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-ink/10 pt-3">
                <span>Collections</span>
                <span className="font-semibold text-ink">{tenant.collections.length}</span>
              </div>
            </div>
          </div>
        </section>

        <SectionCard
          title="Course registry"
          description="Every course should show the relationship between publish state, visibility, collections, and its generated sales page."
        >
          <div className="space-y-4">
            {tenant.courses.map((course) => (
              <article
                key={course.id}
                className="grid gap-4 border-t border-ink/10 py-5 lg:grid-cols-[1fr_240px_240px]"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-ember">
                    {course.publishState} / {course.visibility}
                  </p>
                  <h2 className="mt-2 font-[var(--font-display)] text-3xl text-ink">
                    {course.title}
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-slate">
                    {course.subtitle}
                  </p>
                </div>
                <div className="grid gap-2 text-sm text-slate">
                  <p>Catalog visible: {String(course.catalogVisible)}</p>
                  <p>Collections: {course.collectionSlugs.join(", ")}</p>
                  <p>Instructor: {course.instructor}</p>
                </div>
                <div className="grid gap-2 text-sm text-slate">
                  <p>Price: {course.currency} {course.price}</p>
                  <p>Modules: {course.modules.length}</p>
                  <p>Route: /{tenant.slug}/courses/{course.slug}</p>
                </div>
              </article>
            ))}
          </div>
        </SectionCard>
      </WorkspaceShell>
    </>
  );
}
