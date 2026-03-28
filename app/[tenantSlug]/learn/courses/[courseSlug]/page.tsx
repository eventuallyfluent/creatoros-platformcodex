import Link from "next/link";
import { MessageSquare, PlayCircle } from "lucide-react";
import { notFound } from "next/navigation";

import { SectionCard, TenantHeader } from "@/components/shell";
import { listLessonComments } from "@/lib/repositories/learning";
import { getTenantBySlug } from "@/lib/repositories/tenants";
import { getCourse, getOrderedLessons } from "@/lib/queries";

export default async function StudentCoursePage({
  params
}: {
  params: Promise<{ tenantSlug: string; courseSlug: string }>;
}) {
  const { tenantSlug, courseSlug } = await params;
  const tenant = await getTenantBySlug(tenantSlug);
  const course = await getCourse(tenantSlug, courseSlug);

  if (!tenant || !course) {
    notFound();
  }

  const orderedLessons = await getOrderedLessons(tenantSlug, courseSlug);
  const activeLesson = orderedLessons[0];

  if (!activeLesson) {
    notFound();
  }
  const comments = await listLessonComments(tenantSlug, courseSlug, activeLesson.lesson.id);

  return (
    <>
      <TenantHeader tenant={tenant} active="Student" />
      <main className="mx-auto grid max-w-7xl gap-6 px-6 py-8 lg:grid-cols-[320px_minmax(0,1fr)]">
        <aside className="rounded-panel border border-white/70 bg-white/88 p-5 shadow-panel">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-600">
            Course navigation
          </p>
          <h1 className="mt-3 font-[var(--font-display)] text-3xl leading-tight text-ink">
            {course.title}
          </h1>
          <p className="mt-3 text-sm leading-7 text-slate">{course.subtitle}</p>

          <div className="mt-8 space-y-5">
            {course.modules.map((module, moduleIndex) => (
              <div key={module.id} className="space-y-3">
                <div className="border-t border-ink/10 pt-3">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate">
                    Module {moduleIndex + 1}
                  </p>
                  <p className="mt-1 font-semibold text-ink">{module.title}</p>
                </div>
                <div className="space-y-2">
                  {module.lessons.map((lesson) => {
                    const isActive = lesson.id === activeLesson.lesson.id;

                    return (
                      <Link
                        key={lesson.id}
                        href={`/${tenant.slug}/learn/courses/${course.slug}/lessons/${lesson.id}`}
                        className={`block rounded-[20px] px-4 py-3 text-sm transition ${
                          isActive
                            ? "bg-ink text-white"
                            : "bg-sand/70 text-slate hover:bg-sand hover:text-ink"
                        }`}
                      >
                        <p className="font-medium">{lesson.title}</p>
                        <p className={`mt-1 text-xs ${isActive ? "text-white/65" : "text-slate"}`}>
                          {lesson.type} / {lesson.durationMinutes} min
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>

        <section className="space-y-6">
          <div className="rounded-panel bg-[linear-gradient(135deg,#0f172a_0%,#1e293b_100%)] p-6 text-white shadow-panel">
            <p className="text-xs uppercase tracking-[0.2em] text-white/50">
              Student player
            </p>
            <h2 className="mt-3 font-[var(--font-display)] text-4xl leading-tight">
              Large primary lesson area, with curriculum always visible beside it.
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/75">
              This course view opens directly into the player layout. Students should not
              have to jump between a course outline page and a separate player mental model.
            </p>
          </div>

          <SectionCard
            title={activeLesson.lesson.title}
            description={`From ${activeLesson.module.title}. The video area should dominate the layout, with comments immediately below it.`}
          >
            <div className="space-y-6">
              <div className="overflow-hidden rounded-[28px] border border-ink/10 bg-ink">
                {activeLesson.lesson.type === "video" && activeLesson.lesson.embedUrl ? (
                  <iframe
                    className="aspect-video w-full"
                    src={activeLesson.lesson.embedUrl}
                    title={activeLesson.lesson.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div
                    className="relative aspect-video bg-cover bg-center"
                    style={{ backgroundImage: `url(${course.heroImage})` }}
                  >
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.15)_0%,rgba(15,23,42,0.72)_100%)]" />
                    <div className="absolute inset-0 flex flex-col justify-between p-6 text-white">
                      <div className="flex items-center justify-between text-sm text-white/70">
                        <span>{activeLesson.lesson.type} embed</span>
                        <span>{activeLesson.lesson.durationMinutes} min</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-ink">
                          <PlayCircle className="h-7 w-7" />
                        </div>
                        <div>
                          <p className="text-xs uppercase tracking-[0.18em] text-white/60">
                            Active lesson
                          </p>
                          <p className="mt-1 text-xl font-semibold">{activeLesson.lesson.title}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="grid gap-4 lg:grid-cols-[1fr_260px]">
                <div className="space-y-4">
                  <div className="border-t border-ink/10 pt-4">
                    <p className="text-sm leading-7 text-slate">
                      {activeLesson.lesson.summary} In the production version, this area
                      becomes the actual embedded video or media renderer with progress tracking.
                    </p>
                  </div>

                  <div className="rounded-[24px] border border-ink/10 bg-sand/55 p-5">
                    <div className="flex items-center gap-2 text-ink">
                      <MessageSquare className="h-4 w-4 text-sky-600" />
                      <p className="text-sm font-semibold">Comments</p>
                    </div>
                    <div className="mt-4 space-y-4">
                      {comments.length ? (
                        comments.map((comment) => (
                          <article key={comment.id} className="border-t border-ink/10 pt-4">
                            <div className="flex items-center justify-between">
                              <p className="font-medium text-ink">{comment.displayName}</p>
                              <p className="text-xs uppercase tracking-[0.18em] text-slate">
                                {new Date(comment.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                            <p className="mt-2 text-sm leading-7 text-slate">{comment.body}</p>
                          </article>
                        ))
                      ) : (
                        <div className="border-t border-ink/10 pt-4">
                          <p className="text-sm leading-7 text-slate">
                            No comments yet. Open the full lesson player to add the first one.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="rounded-[24px] border border-ink/10 bg-white p-5">
                  <p className="text-xs uppercase tracking-[0.18em] text-sky-600">
                    Next step
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate">
                    Open the full lesson page to move through the sequence with previous/next controls and final review handling.
                  </p>
                  <Link
                    href={`/${tenant.slug}/learn/courses/${course.slug}/lessons/${activeLesson.lesson.id}`}
                    className="mt-5 inline-flex rounded-full bg-ink px-5 py-2 text-sm font-semibold text-white"
                  >
                    Enter lesson player
                  </Link>
                </div>
              </div>
            </div>
          </SectionCard>
        </section>
      </main>
    </>
  );
}
