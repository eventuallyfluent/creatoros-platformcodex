import { notFound } from "next/navigation";

import { SectionCard, TenantHeader, WorkspaceShell } from "@/components/shell";
import { getTenantBySlug } from "@/lib/repositories/tenants";

const importTypes = [
  {
    name: "Courses",
    summary: "Seed new courses and generate canonical sales pages from the same source data."
  },
  {
    name: "Modules",
    summary: "Bind structure to a target course without breaking sequencing."
  },
  {
    name: "Lessons",
    summary: "Load lesson content, media references, and ordering in bulk."
  },
  {
    name: "Students",
    summary: "Migrate customer identities with duplicate-safe matching rules."
  },
  {
    name: "Enrollments",
    summary: "Grant access per course with retry-safe import behavior."
  }
];

export default async function ImportsAdminPage({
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
      <TenantHeader tenant={tenant} active="Imports" admin />
      <WorkspaceShell
        label="Tenant admin"
        title="Import center"
        description="Migration is a first-class operational workflow with templates, previews, row errors, and retry-safe execution."
        accent="tenant"
        sidebar={[
          { label: "Overview", href: `/${tenant.slug}/admin` },
          { label: "Catalog", href: `/${tenant.slug}/admin/catalog`, meta: String(tenant.courses.length) },
          { label: "Reviews", href: `/${tenant.slug}/admin/reviews`, meta: String(tenant.reviews.length) },
          { label: "Imports", href: `/${tenant.slug}/admin/imports`, active: true },
          { label: "Commerce", meta: String(tenant.orders.length) }
        ]}
      >
        <section className="grid gap-4 xl:grid-cols-3">
          <div className="rounded-panel bg-[linear-gradient(135deg,#ffffff_0%,#eff6ff_100%)] p-6 shadow-panel xl:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-ember">Migration posture</p>
            <h2 className="mt-3 font-[var(--font-display)] text-4xl leading-tight text-ink">
              The replacement path from the old Perseus course stack has to be explicit.
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate">
              Imports should be visible, safe, and understandable: one-course-at-a-time
              when needed, validation before execution, and row-level failure handling
              after processing.
            </p>
          </div>
          <div className="rounded-panel border border-white/70 bg-white/82 p-6 shadow-panel">
            <p className="text-xs uppercase tracking-[0.2em] text-ember">Required flow</p>
            <div className="mt-5 space-y-3 text-sm text-slate">
              <div className="border-t border-ink/10 pt-3">Upload template-compatible CSV</div>
              <div className="border-t border-ink/10 pt-3">Map fields and validate</div>
              <div className="border-t border-ink/10 pt-3">Dry run before execution</div>
              <div className="border-t border-ink/10 pt-3">Retry only failed rows safely</div>
            </div>
          </div>
        </section>

        <SectionCard
          title="Import types"
          description="The import center belongs in the main admin navigation because migration and bulk operations are not edge cases."
        >
          <div className="grid gap-5 md:grid-cols-2">
            {importTypes.map((item) => (
              <article key={item.name} className="grid gap-3 border-t border-ink/10 pt-5">
                <h2 className="text-2xl font-semibold text-ink">{item.name}</h2>
                <p className="text-sm leading-7 text-slate">{item.summary}</p>
              </article>
            ))}
          </div>
        </SectionCard>
      </WorkspaceShell>
    </>
  );
}
