import Link from "next/link";
import { notFound } from "next/navigation";

import { PageFrame, TenantHeader } from "@/components/shell";
import { getTenantBySlug } from "@/lib/repositories/tenants";

export default async function CollectionsPage({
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
      <TenantHeader tenant={tenant} active="Collections" />
      <PageFrame>
        <section className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr]">
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-ember">
              Collections
            </p>
            <h1 className="font-[var(--font-display)] text-5xl leading-tight text-ink">
              Curated paths for students who want structure without losing course-level clarity.
            </h1>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="border-t border-ink/10 pt-4">
              <p className="text-sm font-semibold text-ink">Collection role</p>
              <p className="mt-2 text-sm leading-7 text-slate">
                Group products into coherent offers and learning journeys without corrupting public catalog logic.
              </p>
            </div>
            <div className="border-t border-ink/10 pt-4">
              <p className="text-sm font-semibold text-ink">Perseus example</p>
              <p className="mt-2 text-sm leading-7 text-slate">
                A single core path can bundle foundational study and applied practice while preserving direct course sales.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-8">
          {tenant.collections.map((collection) => (
            <article
              key={collection.id}
              className="grid gap-6 rounded-panel border border-white/70 bg-white/84 p-6 shadow-panel lg:grid-cols-[1fr_280px]"
            >
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.18em] text-ember">
                  {collection.publishState}
                </p>
                <div className="space-y-3">
                  <h2 className="font-[var(--font-display)] text-4xl leading-tight text-ink">
                    {collection.title}
                  </h2>
                  <p className="max-w-3xl text-sm leading-7 text-slate">
                    {collection.description}
                  </p>
                </div>
              </div>
              <div className="flex flex-col justify-between gap-5 rounded-[28px] border border-ink/10 bg-sand/70 p-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate">Included courses</p>
                  <ul className="mt-3 space-y-2 text-sm text-slate">
                    {collection.courseSlugs.map((courseSlug) => (
                      <li key={courseSlug}>{courseSlug}</li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={`/${tenant.slug}/courses/${collection.courseSlugs[0]}`}
                  className="rounded-full bg-ink px-5 py-2 text-center text-sm font-semibold text-white"
                >
                  Open first course
                </Link>
              </div>
            </article>
          ))}
        </section>
      </PageFrame>
    </>
  );
}
