import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, PlayCircle } from "lucide-react";
import { notFound } from "next/navigation";

import { LessonInteractions } from "@/components/lesson-interactions";
import { TenantHeader } from "@/components/shell";
import { getTenantBySlug } from "@/lib/repositories/tenants";
import { getLesson, getOrderedLessons } from "@/lib/queries";
import { listLessonComments } from "@/lib/repositories/learning";

export default async function LessonPlayerPage({
  params
}: {
  params: Promise<{ tenantSlug: string; courseSlug: string; lessonId: string }>;
}) {
  const { tenantSlug, courseSlug, lessonId } = await params;
  const tenant = await getTenantBySlug(tenantSlug);
  const lessonData = await getLesson(tenantSlug, courseSlug, lessonId);

  if (!tenant || !lessonData) {
    notFound();
  }

  const { course, module, lesson } = lessonData;
  const orderedLessons = await getOrderedLessons(tenantSlug, courseSlug);
  const currentIndex = orderedLessons.findIndex((entry) => entry.lesson.id === lessonId);
  const previousLesson = currentIndex > 0 ? orderedLessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex >= 0 && currentIndex < orderedLessons.length - 1
      ? orderedLessons[currentIndex + 1]
      : null;
  const isFinalLesson = currentIndex === orderedLessons.length - 1;
  const comments = await listLessonComments(tenantSlug, courseSlug, lessonId);

  return (
    <>
      <TenantHeader tenant={tenant} active="Student" />
      <main className="mx-auto grid max-w-7xl gap-6 px-6 py-8 lg:grid-cols-[320px_minmax(0,1fr)]">
        <aside className="rounded-panel border border-white/70 bg-white/88 p-5 shadow-panel">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-600">
            Modules and lessons
          </p>
          <h1 className="mt-3 font-[var(--font-display)] text-3xl leading-tight text-ink">
            {course.title}
          </h1>
          <p className="mt-3 text-sm leading-7 text-slate">
            {course.subtitle}
          </p>

          <div className="mt-8 space-y-5">
            {course.modules.map((entryModule, moduleIndex) => (
              <div key={entryModule.id} className="space-y-3">
                <div className="border-t border-ink/10 pt-3">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate">
                    Module {moduleIndex + 1}
                  </p>
                  <p className="mt-1 font-semibold text-ink">{entryModule.title}</p>
                </div>
                <div className="space-y-2">
                  {entryModule.lessons.map((entryLesson) => {
                    const isActive = entryLesson.id === lesson.id;

                    return (
                      <Link
                        key={entryLesson.id}
                        href={`/${tenant.slug}/learn/courses/${course.slug}/lessons/${entryLesson.id}`}
                        className={`block rounded-[20px] px-4 py-3 text-sm transition ${
                          isActive
                            ? "bg-ink text-white"
                            : "bg-sand/70 text-slate hover:bg-sand hover:text-ink"
                        }`}
                      >
                        <p className="font-medium">{entryLesson.title}</p>
                        <p className={`mt-1 text-xs ${isActive ? "text-white/65" : "text-slate"}`}>
                          {entryLesson.type} / {entryLesson.durationMinutes} min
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
              {module.title}
            </p>
            <h2 className="mt-3 font-[var(--font-display)] text-4xl leading-tight">
              {lesson.title}
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/75">
              {lesson.summary}
            </p>
          </div>

          <div className="space-y-6">
            <div className="overflow-hidden rounded-panel border border-ink/10 bg-ink shadow-panel">
              {lesson.type === "video" && lesson.embedUrl ? (
                <iframe
                  className="aspect-video w-full"
                  src={lesson.embedUrl}
                  title={lesson.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div
                  className="relative aspect-video bg-cover bg-center"
                  style={{ backgroundImage: `url(${course.heroImage})` }}
                >
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.1)_0%,rgba(15,23,42,0.72)_100%)]" />
                  <div className="absolute inset-0 flex flex-col justify-between p-6 text-white">
                    <div className="flex items-center justify-between text-sm text-white/70">
                      <span>{lesson.type} embed</span>
                      <span>{lesson.durationMinutes} min</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-ink">
                        <PlayCircle className="h-8 w-8" />
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.18em] text-white/60">
                          Active lesson
                        </p>
                        <p className="mt-1 text-2xl font-semibold">{lesson.title}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="grid gap-6 xl:grid-cols-[1fr_280px]">
              <div className="space-y-6">
                <div className="rounded-panel border border-white/70 bg-white/86 p-6 shadow-panel">
                  <p className="text-sm leading-7 text-slate">
                    {lesson.summary} In production, this region becomes the actual embedded
                    lesson renderer with video, audio, or text content, plus progress tracking.
                  </p>
                </div>

                <LessonInteractions
                  tenantSlug={tenant.slug}
                  courseSlug={course.slug}
                  lessonId={lesson.id}
                  isFinalLesson={isFinalLesson}
                  initialComments={comments}
                />
              </div>

              <div className="space-y-6">
                <div className="rounded-panel border border-white/70 bg-white/86 p-6 shadow-panel">
                  <p className="text-xs uppercase tracking-[0.18em] text-sky-600">
                    Lesson navigation
                  </p>
                  <div className="mt-4 space-y-3">
                    {previousLesson ? (
                      <Link
                        href={`/${tenant.slug}/learn/courses/${course.slug}/lessons/${previousLesson.lesson.id}`}
                        className="flex items-center justify-between rounded-[24px] border border-ink/10 px-4 py-4 text-sm text-slate transition hover:bg-sand"
                      >
                        <span className="flex items-center gap-2">
                          <ArrowLeft className="h-4 w-4" />
                          Previous
                        </span>
                        <span className="font-medium text-ink">{previousLesson.lesson.title}</span>
                      </Link>
                    ) : null}

                    {nextLesson ? (
                      <Link
                        href={`/${tenant.slug}/learn/courses/${course.slug}/lessons/${nextLesson.lesson.id}`}
                        className="flex items-center justify-between rounded-[24px] border border-ink/10 px-4 py-4 text-sm text-slate transition hover:bg-sand"
                      >
                        <span className="font-medium text-ink">{nextLesson.lesson.title}</span>
                        <span className="flex items-center gap-2">
                          Next
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      </Link>
                    ) : null}
                  </div>
                </div>

                {isFinalLesson ? (
                  <div className="rounded-panel border border-emerald-200 bg-emerald-50 p-6 shadow-panel">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-1 h-5 w-5 text-emerald-600" />
                      <div className="space-y-2">
                        <p className="font-semibold text-ink">Completion and review</p>
                        <p className="text-sm leading-7 text-slate">
                          Completing this final lesson should open the review prompt and send the response into the shared review bank.
                        </p>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
