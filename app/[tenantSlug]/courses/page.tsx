import Link from "next/link";
import { notFound } from "next/navigation";

import { PageFrame, TenantHeader } from "@/components/shell";
import { getTenantBySlug } from "@/lib/repositories/tenants";

export default async function CoursesIndex({
  params
}: {
  params: Promise<{ tenantSlug: string }>;
}) {
  const { tenantSlug } = await params;
  const tenant = await getTenantBySlug(tenantSlug);

  if (!tenant) {
    notFound();
  }

  const courses = tenant.courses.filter(
    (course) => course.publishState === "published" && course.catalogVisible
  );

  return (
    <>
      <TenantHeader tenant={tenant} active="Courses" />
      <PageFrame>
        <section className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-ember">
              Course catalog
            </p>
            <h1 className="font-[var(--font-display)] text-5xl leading-tight text-ink">
              Standalone courses stay visible even when they are also part of collections.
            </h1>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="border-t border-ink/10 pt-4">
              <p className="text-sm font-semibold text-ink">Public rule</p>
              <p className="mt-2 text-sm leading-7 text-slate">
                Collections curate. They do not hide independently published courses.
              </p>
            </div>
            <div className="border-t border-ink/10 pt-4">
              <p className="text-sm font-semibold text-ink">Perseus stance</p>
              <p className="mt-2 text-sm leading-7 text-slate">
                The storefront stays simple and sales-page-first instead of turning into a marketplace maze.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-8">
          {courses.map((course) => (
            <article
              key={course.id}
              className="grid gap-6 border-t border-ink/10 py-6 lg:grid-cols-[1fr_280px]"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="text-xs uppercase tracking-[0.18em] text-ember">
                    {course.category}
                  </p>
                  <p className="text-sm text-slate">
                    In collections: {course.collectionSlugs.join(", ")}
                  </p>
                </div>
                <div className="space-y-3">
                  <h2 className="font-[var(--font-display)] text-4xl leading-tight text-ink">
                    {course.title}
                  </h2>
                  <p className="max-w-3xl text-sm leading-7 text-slate">
                    {course.subtitle}
                  </p>
                </div>
              </div>
              <div className="flex flex-col justify-between gap-5 rounded-[28px] border border-ink/10 bg-white/80 p-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate">Price</p>
                  <p className="mt-2 text-2xl font-semibold text-ink">
                    {course.currency} {course.price}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate">
                    {course.modules.length} modules with a canonical sales page and student player route.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={`/${tenant.slug}/courses/${course.slug}`}
                    className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-white"
                  >
                    Sales page
                  </Link>
                  <Link
                    href={`/${tenant.slug}/learn/courses/${course.slug}`}
                    className="rounded-full border border-ink/15 px-5 py-2 text-sm font-semibold text-ink"
                  >
                    Student view
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </section>
      </PageFrame>
    </>
  );
}
