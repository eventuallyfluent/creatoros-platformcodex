import { db, hasDatabaseUrl } from "@/lib/db";
import { LessonComment } from "@/lib/domain";
import { getOrderedLessons } from "@/lib/queries";

const fallbackComments = new Map<string, LessonComment[]>([
  [
    "perseus:hermetic-foundations:l1",
    [
      {
        id: "comment-fallback-1",
        tenantSlug: "perseus",
        courseSlug: "hermetic-foundations",
        lessonId: "l1",
        displayName: "Lucian",
        body: "This lesson structure works well. Having the module rail visible stops me from losing my place.",
        createdAt: new Date().toISOString()
      },
      {
        id: "comment-fallback-2",
        tenantSlug: "perseus",
        courseSlug: "hermetic-foundations",
        lessonId: "l1",
        displayName: "Mira",
        body: "Comments directly below the player make much more sense than burying discussion in a separate tab.",
        createdAt: new Date().toISOString()
      }
    ]
  ]
]);

function commentKey(tenantSlug: string, courseSlug: string, lessonId: string) {
  return `${tenantSlug}:${courseSlug}:${lessonId}`;
}

async function resolveLearningContext(tenantSlug: string, courseSlug: string, lessonId?: string) {
  const tenant = await (db as any).tenant.findUnique({
    where: { slug: tenantSlug },
    include: {
      customerProfiles: true,
      products: {
        where: {
          slug: courseSlug,
          type: "COURSE"
        },
        include: {
          entitlements: true,
          course: {
            include: {
              modules: {
                include: {
                  lessons: true
                }
              }
            }
          }
        },
        take: 1
      }
    }
  });

  if (!tenant) {
    throw new Error("Tenant not found");
  }

  const product = tenant.products?.[0];
  if (!product?.course) {
    throw new Error("Course product not found");
  }

  const previewCustomerEmail = process.env.PREVIEW_CUSTOMER_EMAIL?.toLowerCase();
  const customerProfile =
    tenant.customerProfiles.find(
      (profile: any) => previewCustomerEmail && profile.email.toLowerCase() === previewCustomerEmail
    ) ?? tenant.customerProfiles[0];

  if (!customerProfile) {
    throw new Error("Customer profile not found");
  }

  const hasEntitlement = product.entitlements.some(
    (entitlement: any) =>
      entitlement.customerProfileId === customerProfile.id && entitlement.status === "active"
  );

  if (!hasEntitlement) {
    throw new Error("Active entitlement not found");
  }

  const lessons = product.course.modules
    .slice()
    .sort((a: any, b: any) => a.position - b.position)
    .flatMap((module: any) =>
      module.lessons
        .slice()
        .sort((a: any, b: any) => a.position - b.position)
        .map((entry: any) => ({
          ...entry,
          moduleId: module.id
        }))
    );

  const lesson = lessonId ? lessons.find((entry: any) => entry.id === lessonId) : null;

  if (lessonId && !lesson) {
    throw new Error("Lesson not found");
  }

  return {
    tenant,
    product,
    customerProfile,
    lesson,
    lessons
  };
}

export async function listLessonComments(
  tenantSlug: string,
  courseSlug: string,
  lessonId: string
): Promise<LessonComment[]> {
  if (!hasDatabaseUrl) {
    return fallbackComments.get(commentKey(tenantSlug, courseSlug, lessonId)) ?? [];
  }

  try {
    await resolveLearningContext(tenantSlug, courseSlug, lessonId);
  } catch {
    return [];
  }

  const rows = await (db as any).lessonComment.findMany({
    where: {
      tenant: {
        slug: tenantSlug
      },
      lessonId
    },
    orderBy: {
      createdAt: "desc"
    }
  });

  return rows.map((row: any) => ({
    id: row.id,
    tenantSlug,
    courseSlug,
    lessonId,
    displayName: row.displayName,
    body: row.body,
    createdAt: row.createdAt.toISOString()
  }));
}

export async function createLessonComment(input: {
  tenantSlug: string;
  courseSlug: string;
  lessonId: string;
  displayName: string;
  body: string;
}) {
  if (!hasDatabaseUrl) {
    const next: LessonComment = {
      id: `comment-${Date.now()}`,
      tenantSlug: input.tenantSlug,
      courseSlug: input.courseSlug,
      lessonId: input.lessonId,
      displayName: input.displayName,
      body: input.body,
      createdAt: new Date().toISOString()
    };

    const key = commentKey(input.tenantSlug, input.courseSlug, input.lessonId);
    fallbackComments.set(key, [next, ...(fallbackComments.get(key) ?? [])]);
    return next;
  }

  const context = await resolveLearningContext(input.tenantSlug, input.courseSlug, input.lessonId);

  const row = await (db as any).lessonComment.create({
    data: {
      tenantId: context.tenant.id,
      lessonId: context.lesson.id,
      customerProfileId: context.customerProfile.id,
      displayName: input.displayName,
      body: input.body
    }
  });

  return {
    id: row.id,
    tenantSlug: input.tenantSlug,
    courseSlug: input.courseSlug,
    lessonId: input.lessonId,
    displayName: row.displayName,
    body: row.body,
    createdAt: row.createdAt.toISOString()
  } satisfies LessonComment;
}

export async function markLessonProgress(input: {
  tenantSlug: string;
  courseSlug: string;
  lessonId: string;
  progressPercent?: number;
}) {
  if (!hasDatabaseUrl) {
    return {
      ok: true,
      completed: input.progressPercent === 100
    };
  }

  const context = await resolveLearningContext(input.tenantSlug, input.courseSlug, input.lessonId);

  const row = await (db as any).progressRecord.upsert({
    where: {
      lessonId_customerProfileId: {
        lessonId: context.lesson.id,
        customerProfileId: context.customerProfile.id
      }
    },
    update: {
      progressPercent: input.progressPercent ?? 100,
      completedAt: (input.progressPercent ?? 100) >= 100 ? new Date() : null
    },
    create: {
      lessonId: context.lesson.id,
      customerProfileId: context.customerProfile.id,
      progressPercent: input.progressPercent ?? 100,
      completedAt: (input.progressPercent ?? 100) >= 100 ? new Date() : null
    }
  });

  const orderedLessons = await getOrderedLessons(input.tenantSlug, input.courseSlug);
  const isFinalLesson =
    orderedLessons[orderedLessons.length - 1]?.lesson.id === context.lesson.id &&
    row.progressPercent >= 100;

  return {
    ok: true,
    completed: row.progressPercent >= 100,
    shouldPromptReview: isFinalLesson
  };
}

export async function submitCourseReview(input: {
  tenantSlug: string;
  courseSlug: string;
  rating: number;
  body: string;
  displayName: string;
}) {
  if (!hasDatabaseUrl) {
    return {
      ok: true,
      moderationState: "pending"
    };
  }

  const context = await resolveLearningContext(input.tenantSlug, input.courseSlug);

  await (db as any).review.create({
    data: {
      tenantId: context.tenant.id,
      productId: context.product.id,
      customerProfileId: context.customerProfile.id,
      source: "COURSE_COMPLETION",
      moderationState: "PENDING",
      rating: input.rating,
      body: input.body,
      displayName: input.displayName
    }
  });

  return {
    ok: true,
    moderationState: "pending"
  };
}
