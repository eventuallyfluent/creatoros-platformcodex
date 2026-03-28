import { NextResponse } from "next/server";
import { z } from "zod";

import { createCourseSalesPage } from "@/lib/sales-pages";

const createCourseSchema = z.object({
  tenantSlug: z.string().min(1),
  slug: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  instructor: z.string().min(1),
  category: z.string().min(1),
  price: z.number().nonnegative()
});

export async function POST(
  request: Request,
  context: { params: Promise<{ tenantSlug: string }> }
) {
  const { tenantSlug } = await context.params;
  const payload = createCourseSchema.parse(await request.json());

  const generatedPage = createCourseSalesPage({
    id: `course-${payload.slug}`,
    tenantSlug,
    slug: payload.slug,
    title: payload.title,
    subtitle: payload.subtitle,
    instructor: payload.instructor,
    category: payload.category,
    heroImage:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    audience: [],
    outcomes: [],
    curriculumHighlights: [],
    price: payload.price,
    currency: "USD",
    publishState: "draft",
    visibility: "internal",
    catalogVisible: false,
    collectionSlugs: [],
    modules: []
  });

  return NextResponse.json({
    message: "Course blueprint accepted. Canonical sales page scaffold generated.",
    course: payload,
    generatedSalesPage: generatedPage
  });
}
