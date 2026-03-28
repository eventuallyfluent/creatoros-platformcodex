import { Collection, Course, Enrollment, Lesson, Module, Order, Review, Tenant } from "@/lib/domain";
import { createCourseSalesPage } from "@/lib/sales-pages";

function toLesson(record: any): Lesson {
  const firstAsset = Array.isArray(record.assets) ? record.assets[0] : null;

  return {
    id: record.id,
    title: record.title,
    type: (record.lessonType ?? "text") as Lesson["type"],
    summary: record.summary ?? "",
    embedUrl:
      firstAsset?.assetType === "video" || firstAsset?.assetType === "embed"
        ? firstAsset?.sourceUrl ?? undefined
        : undefined,
    durationMinutes: record.estimatedMinutes ?? 0,
    position: record.position ?? 0
  };
}

function toModule(record: any): Module {
  const lessons = Array.isArray(record.lessons)
    ? [...record.lessons].sort((a, b) => a.position - b.position).map(toLesson)
    : [];

  return {
    id: record.id,
    title: record.title,
    position: record.position ?? 0,
    lessons
  };
}

function toCourse(tenantSlug: string, record: any, collectionMemberships: any[]): Course {
  const modules = Array.isArray(record.course?.modules)
    ? [...record.course.modules].sort((a, b) => a.position - b.position).map(toModule)
    : [];

  return {
    id: record.id,
    tenantSlug,
    slug: record.slug,
    title: record.title,
    subtitle: record.subtitle ?? "",
    instructor: record.course?.instructorName ?? "Unknown instructor",
    category: record.course?.category ?? "Course",
    heroImage: record.course?.heroImageUrl ?? "",
    audience: Array.isArray(record.course?.audienceJson) ? record.course.audienceJson : [],
    outcomes: Array.isArray(record.course?.outcomesJson) ? record.course.outcomesJson : [],
    curriculumHighlights: Array.isArray(record.course?.curriculumJson)
      ? record.course.curriculumJson
      : [],
    price: record.offers?.[0]?.prices?.[0]?.amount ?? 0,
    currency: record.offers?.[0]?.prices?.[0]?.currency ?? "USD",
    publishState: String(record.publishState ?? "DRAFT").toLowerCase() as Course["publishState"],
    visibility: String(record.visibility ?? "PUBLIC").toLowerCase() as Course["visibility"],
    catalogVisible: Boolean(record.catalogVisible),
    collectionSlugs: collectionMemberships
      .filter((entry) => entry.courseId === record.course?.id)
      .map((entry) => entry.collection?.product?.slug)
      .filter(Boolean),
    modules
  };
}

function toCollection(tenantSlug: string, record: any, collectionMemberships: any[]): Collection {
  return {
    id: record.id,
    tenantSlug,
    slug: record.slug,
    title: record.title,
    description: record.collection?.description ?? "",
    courseSlugs: collectionMemberships
      .filter((entry) => entry.collectionId === record.collection?.id)
      .map((entry) => entry.course?.product?.slug)
      .filter(Boolean),
    publishState: String(record.publishState ?? "DRAFT").toLowerCase() as Collection["publishState"]
  };
}

function toReview(tenantSlug: string, record: any, productSlug: string): Review {
  return {
    id: record.id,
    tenantSlug,
    productSlug,
    source: String(record.source ?? "SALES_PAGE").toLowerCase() as Review["source"],
    rating: record.rating,
    body: record.body,
    displayName: record.displayName,
    featured: Boolean(record.featured),
    moderationState: String(record.moderationState ?? "PENDING").toLowerCase() as Review["moderationState"],
    submittedAt: record.submittedAt?.toISOString?.() ?? new Date().toISOString()
  };
}

function toOrder(record: any): Order {
  return {
    id: record.id,
    productSlug: record.items?.[0]?.product?.slug ?? "unknown-product",
    amount: record.totalAmount ?? 0,
    currency: record.currency ?? "USD",
    paymentStatus: String(record.payments?.[0]?.status ?? "pending").toLowerCase() as Order["paymentStatus"],
    createdAt: record.createdAt?.toISOString?.() ?? new Date().toISOString()
  };
}

function toEnrollments(record: any, courses: Course[]): Enrollment[] {
  const courseMap = new Map(courses.map((course) => [course.id, course]));
  const rawCourseProductMap = new Map<string, any>(
    record.products
      .filter((product: any) => product.type === "COURSE")
      .map((product: any) => [product.id, product])
  );

  return (record.enrollments ?? []).map((enrollment: any) => {
    const course = courseMap.get(enrollment.courseId);
    const rawCourse = rawCourseProductMap.get(enrollment.courseId);
    const customerProfileId = enrollment.entitlement?.customerProfileId;
    const allLessons = rawCourse?.course?.modules?.flatMap((module: any) => module.lessons) ?? [];
    const completedLessons = allLessons.filter((lesson: any) =>
      lesson.progressRecords?.some(
        (progress: any) =>
          progress.customerProfileId === customerProfileId && progress.completedAt
      )
    );
    const nextLesson =
      allLessons.find(
        (lesson: any) =>
          !lesson.progressRecords?.some(
            (progress: any) =>
              progress.customerProfileId === customerProfileId && progress.completedAt
          )
      ) ?? allLessons[allLessons.length - 1];

    const progressPercent =
      allLessons.length > 0
        ? Math.round((completedLessons.length / allLessons.length) * 100)
        : 0;

    return {
      id: enrollment.id,
      productSlug: course?.slug ?? "unknown-course",
      progressPercent,
      currentLessonTitle: nextLesson?.title ?? "No lesson available",
      entitlementStatus:
        enrollment.entitlement?.status === "active" ? "active" : "pending"
    } satisfies Enrollment;
  });
}

export function mapTenantRecordToDomain(record: any): Tenant {
  const tenantSlug = record.slug;
  const collectionMemberships = record.products.flatMap((product: any) =>
    product.collection?.courses?.map((entry: any) => ({
      ...entry,
      collection: product.collection
    })) ?? []
  );

  const courses = record.products
    .filter((product: any) => product.type === "COURSE")
    .map((product: any) => toCourse(tenantSlug, product, collectionMemberships));

  const collections = record.products
    .filter((product: any) => product.type === "COLLECTION")
    .map((product: any) => toCollection(tenantSlug, product, collectionMemberships));

  const reviews = record.reviews.map((review: any) =>
    toReview(tenantSlug, review, review.product?.slug ?? "unknown-product")
  );

  return {
    id: record.id,
    slug: tenantSlug,
    name: record.name,
    heroTagline: record.storefront?.title ?? record.name,
    description: record.storefront?.description ?? "",
    theme: {
      primary: "#0F172A",
      secondary: "#475569",
      accent: "#2563EB",
      background: "#F6F7FB",
      surface: "#FFFFFF",
      foreground: "#0F172A"
    },
    navigation: ["Home", "Courses", "Collections", "About", "Login"],
    courses,
    collections,
    salesPages: courses.map(createCourseSalesPage),
    reviews,
    enrollments: toEnrollments(record, courses),
    orders: record.orders.map(toOrder),
    platformFlags: record.featureFlags.map((flag: any) => flag.key)
  };
}
