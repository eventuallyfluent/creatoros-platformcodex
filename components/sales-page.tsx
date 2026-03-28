import Image from "next/image";
import Link from "next/link";

import { ReviewGrid } from "@/components/reviews";
import { Course, SalesPage } from "@/lib/domain";
import { getApprovedReviews } from "@/lib/queries";

export async function SalesPageView({
  tenantSlug,
  course,
  salesPage
}: {
  tenantSlug: string;
  course: Course;
  salesPage: SalesPage;
}) {
  const reviewMap = await Promise.all(
    salesPage.sections
      .filter((section) => section.type === "reviews")
      .map(async (section) => ({
        sectionId: section.id,
        reviews: await getApprovedReviews(tenantSlug, section.filter.productSlug)
      }))
  );

  return (
    <div className="space-y-10">
      {salesPage.sections.map((section) => {
        if (section.type === "hero") {
          return (
            <section
              key={section.id}
              className="overflow-hidden rounded-panel bg-white shadow-panel"
            >
              <div className="grid gap-0 lg:grid-cols-[1.02fr_0.98fr]">
                <div className="flex flex-col justify-between px-8 py-8 lg:px-10 lg:py-10">
                  <div className="space-y-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ember">
                      {section.eyebrow}
                    </p>
                    <div className="space-y-4">
                      <h1 className="max-w-3xl font-[var(--font-display)] text-5xl leading-[1.02] text-ink sm:text-6xl">
                        {section.title}
                      </h1>
                      <p className="max-w-2xl text-lg leading-8 text-slate">
                        {section.description}
                      </p>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-3">
                      {section.stats.map((stat) => (
                        <div key={stat.label} className="border-t border-ink/10 pt-3">
                          <p className="text-xs uppercase tracking-[0.18em] text-slate">
                            {stat.label}
                          </p>
                          <p className="mt-2 text-lg font-semibold text-ink">{stat.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <button className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white">
                      Buy for {course.currency} {course.price}
                    </button>
                    <Link
                      href={`/${tenantSlug}/learn/courses/${course.slug}`}
                      className="rounded-full border border-ink/15 bg-white px-6 py-3 text-sm font-semibold text-ink"
                    >
                      Continue learning
                    </Link>
                  </div>
                </div>

                <div className="relative min-h-[360px] bg-slate-200 lg:min-h-[620px]">
                  <Image
                    src={course.heroImage}
                    alt={course.title}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 45vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="max-w-md rounded-[24px] border border-white/20 bg-black/20 p-4 backdrop-blur">
                      <p className="text-xs uppercase tracking-[0.18em] text-white/65">
                        Designed for founder-led education
                      </p>
                      <p className="mt-2 text-sm leading-7 text-white/85">
                        Clear promise, clean curriculum framing, and social proof that
                        does not feel fake or bloated.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        }

        if (section.type === "outcomes") {
          return (
            <section key={section.id} className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="space-y-3">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ember">
                  Outcomes
                </p>
                <h2 className="font-[var(--font-display)] text-4xl leading-tight text-ink">
                  {section.title}
                </h2>
              </div>
              <div className="grid gap-4">
                {section.items.map((item) => (
                  <div key={item} className="border-t border-ink/10 py-4">
                    <p className="max-w-3xl text-base leading-8 text-slate">{item}</p>
                  </div>
                ))}
              </div>
            </section>
          );
        }

        if (section.type === "curriculum") {
          return (
            <section
              key={section.id}
              className="rounded-panel bg-[linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)] p-8 shadow-panel"
            >
              <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
                <div className="space-y-3">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ember">
                    Curriculum
                  </p>
                  <h2 className="font-[var(--font-display)] text-4xl leading-tight text-ink">
                    {section.title}
                  </h2>
                  <p className="text-sm leading-7 text-slate">
                    The page is generated from course structure, so the public promise
                    and the actual learning object stay connected.
                  </p>
                </div>
                <div className="space-y-4">
                  {section.modules.map((module, index) => (
                    <div
                      key={module.title}
                      className="grid gap-3 border-t border-ink/10 py-4 md:grid-cols-[80px_1fr_auto] md:items-center"
                    >
                      <p className="text-xs uppercase tracking-[0.18em] text-slate">
                        Module {index + 1}
                      </p>
                      <div>
                        <p className="text-lg font-semibold text-ink">{module.title}</p>
                        <p className="text-sm text-slate">
                          {module.lessonCount} lessons • {module.totalMinutes} minutes
                        </p>
                      </div>
                      <p className="text-sm text-ember">Auto-seeded</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        if (section.type === "reviews") {
          const matched = reviewMap.find((entry) => entry.sectionId === section.id);

          return (
            <div key={section.id} className="rounded-panel bg-white p-8 shadow-panel">
              <ReviewGrid
                reviews={matched?.reviews ?? []}
                title={section.title}
                description={section.description}
              />
            </div>
          );
        }

        return (
          <section
            key={section.id}
            className="rounded-panel bg-[linear-gradient(135deg,#0f172a_0%,#1d4ed8_100%)] px-8 py-10 text-white shadow-panel"
          >
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-white/55">Enrollment</p>
                <h2 className="mt-3 max-w-2xl font-[var(--font-display)] text-4xl leading-tight">
                  {section.title}
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-white/78">
                  {section.description}
                </p>
              </div>
              <button className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink">
                {section.buttonLabel}
              </button>
            </div>
          </section>
        );
      })}
    </div>
  );
}
