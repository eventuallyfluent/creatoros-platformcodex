import Link from "next/link";
import { notFound } from "next/navigation";

import { ReviewGrid } from "@/components/reviews";
import { PageFrame, SectionCard, TenantHeader } from "@/components/shell";
import { getTenantBySlug } from "@/lib/repositories/tenants";

export default async function TenantHome({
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
      <TenantHeader tenant={tenant} active="Home" />
      <PageFrame>
        <section className="overflow-hidden rounded-panel border border-white/70 bg-[linear-gradient(135deg,#0f172a_0%,#111827_52%,#2563eb_100%)] px-8 py-10 text-white shadow-panel">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-6">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/55">
                First CreatorOS tenant
              </p>
              <div className="space-y-4">
                <p className="font-[var(--font-display)] text-2xl text-white/88">
                  {tenant.name}
                </p>
                <h1 className="max-w-4xl font-[var(--font-display)] text-5xl leading-[1.02] sm:text-6xl">
                  {tenant.heroTagline}
                </h1>
              </div>
              <p className="max-w-2xl text-lg leading-8 text-white/72">
                {tenant.description}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href={`/${tenant.slug}/courses`}
                  className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink"
                >
                  Browse courses
                </Link>
                <Link
                  href={`/${tenant.slug}/collections`}
                  className="rounded-full border border-white/20 bg-white/8 px-6 py-3 text-sm font-semibold text-white"
                >
                  View collection
                </Link>
              </div>
              <div className="grid max-w-3xl gap-4 pt-4 sm:grid-cols-3">
                <div className="border-t border-white/15 pt-3">
                  <p className="text-xs uppercase tracking-[0.22em] text-white/45">Focus</p>
                  <p className="mt-2 text-sm text-white/78">Serious courses</p>
                </div>
                <div className="border-t border-white/15 pt-3">
                  <p className="text-xs uppercase tracking-[0.22em] text-white/45">Model</p>
                  <p className="mt-2 text-sm text-white/78">One-man company friendly</p>
                </div>
                <div className="border-t border-white/15 pt-3">
                  <p className="text-xs uppercase tracking-[0.22em] text-white/45">Intent</p>
                  <p className="mt-2 text-sm text-white/78">Replace the old course stack</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 rounded-[28px] border border-white/12 bg-white/8 p-6 backdrop-blur">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
                  Navigation model
                </p>
                <ul className="mt-5 grid gap-3 text-sm text-white/78">
                  {tenant.navigation.map((item) => (
                    <li key={item} className="flex items-center justify-between border-b border-white/10 pb-3">
                      <span>{item}</span>
                      <span className="text-white/35">/</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[24px] bg-white p-5 text-ink">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember">
                  Design direction
                </p>
                <p className="mt-3 text-sm leading-7 text-slate">
                  Neutral, modern, conversion-aware storefronts for founder-led
                  education brands. Clean enough for software. Warm enough for a
                  personal brand.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-ember">
              Public logic
            </p>
            <h2 className="font-[var(--font-display)] text-4xl leading-tight text-ink">
              Courses stay visible. Collections stay curated. Reviews stay reusable.
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="border-t border-ink/10 pt-4">
              <p className="text-sm font-semibold text-ink">Canonical sales pages</p>
              <p className="mt-2 text-sm leading-7 text-slate">
                Each course owns a dedicated page seeded from course data instead of disconnected page-builder content.
              </p>
            </div>
            <div className="border-t border-ink/10 pt-4">
              <p className="text-sm font-semibold text-ink">Unified review bank</p>
              <p className="mt-2 text-sm leading-7 text-slate">
                Reviews from sales pages and course completion flow into the same moderated source of truth.
              </p>
            </div>
            <div className="border-t border-ink/10 pt-4">
              <p className="text-sm font-semibold text-ink">Collection-safe discovery</p>
              <p className="mt-2 text-sm leading-7 text-slate">
                Courses can belong to collections without vanishing from the main course catalog.
              </p>
            </div>
            <div className="border-t border-ink/10 pt-4">
              <p className="text-sm font-semibold text-ink">Solo-operator clarity</p>
              <p className="mt-2 text-sm leading-7 text-slate">
                The storefront is intentionally direct so one person can run it without drowning in configuration noise.
              </p>
            </div>
          </div>
        </section>

        <SectionCard
          title="Featured courses"
          description="The homepage stays light. Course sales pages do the heavy persuasive work."
          className="bg-white/82"
        >
          <div className="grid gap-8 md:grid-cols-2">
            {tenant.courses.map((course) => (
              <article key={course.id} className="grid gap-4 border-t border-ink/10 pt-5">
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase tracking-[0.18em] text-ember">
                    {course.category}
                  </p>
                  <p className="text-sm font-medium text-slate">
                    {course.currency} {course.price}
                  </p>
                </div>
                <div className="space-y-3">
                  <h2 className="font-[var(--font-display)] text-4xl leading-tight">
                    {course.title}
                  </h2>
                  <p className="text-sm leading-7 text-slate">{course.subtitle}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={`/${tenant.slug}/courses/${course.slug}`}
                    className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-white"
                  >
                    Open sales page
                  </Link>
                  <Link
                    href={`/${tenant.slug}/learn/courses/${course.slug}`}
                    className="rounded-full border border-ink/15 px-5 py-2 text-sm font-semibold"
                  >
                    Student preview
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </SectionCard>

        <section className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
          <ReviewGrid
            reviews={tenant.reviews.filter((review) => review.featured)}
            title="Review bank in action"
            description="Perseus can place this module on the homepage now, while every course sales page includes its own review section by default."
          />
          <div className="rounded-panel bg-white p-6 shadow-panel">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ember">
              Replacement target
            </p>
            <h2 className="mt-4 font-[var(--font-display)] text-4xl leading-tight text-ink">
              Replace `courses.perseusarcaneacademy.com` with a cleaner commercial system.
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate">
              The UI should feel credible to paying customers, simple enough for
              a one-person operator to run, and strong enough to become the base
              pattern for future CreatorOS tenants.
            </p>
            <div className="mt-6 space-y-3 text-sm text-slate">
              <div className="border-t border-ink/10 pt-3">Neutral modern design language</div>
              <div className="border-t border-ink/10 pt-3">Sales-page-first merchandising</div>
              <div className="border-t border-ink/10 pt-3">Reusable social proof modules</div>
            </div>
          </div>
        </section>
      </PageFrame>
    </>
  );
}
