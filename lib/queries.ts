import { getTenantBySlug } from "@/lib/repositories/tenants";

export async function requireTenant(tenantSlug: string) {
  const tenant = await getTenantBySlug(tenantSlug);

  if (!tenant) {
    throw new Error(`Tenant not found: ${tenantSlug}`);
  }

  return tenant;
}

export async function getCourse(tenantSlug: string, courseSlug: string) {
  const tenant = await requireTenant(tenantSlug);
  return tenant.courses.find((course) => course.slug === courseSlug) ?? null;
}

export async function getSalesPage(tenantSlug: string, courseSlug: string) {
  const tenant = await requireTenant(tenantSlug);
  return tenant.salesPages.find((page) => page.courseSlug === courseSlug) ?? null;
}

export async function getApprovedReviews(tenantSlug: string, productSlug: string) {
  const tenant = await requireTenant(tenantSlug);
  return tenant.reviews.filter(
    (review) =>
      review.productSlug === productSlug && review.moderationState === "approved"
  );
}

export async function getLesson(
  tenantSlug: string,
  courseSlug: string,
  lessonId: string
) {
  const course = await getCourse(tenantSlug, courseSlug);

  if (!course) {
    return null;
  }

  for (const module of course.modules) {
    const lesson = module.lessons.find((entry) => entry.id === lessonId);

    if (lesson) {
      return {
        course,
        module,
        lesson
      };
    }
  }

  return null;
}

export async function getOrderedLessons(tenantSlug: string, courseSlug: string) {
  const course = await getCourse(tenantSlug, courseSlug);

  if (!course) {
    return [];
  }

  return course.modules.flatMap((module) =>
    module.lessons.map((lesson) => ({
      module,
      lesson
    }))
  );
}
