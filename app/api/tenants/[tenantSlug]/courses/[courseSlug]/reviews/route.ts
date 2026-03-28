import { NextResponse } from "next/server";
import { z } from "zod";

import { submitCourseReview } from "@/lib/repositories/learning";

const reviewSchema = z.object({
  displayName: z.string().min(1).max(80),
  body: z.string().min(10).max(5000),
  rating: z.number().int().min(1).max(5)
});

export async function POST(
  request: Request,
  context: { params: Promise<{ tenantSlug: string; courseSlug: string }> }
) {
  const { tenantSlug, courseSlug } = await context.params;
  const payload = reviewSchema.parse(await request.json());

  const result = await submitCourseReview({
    tenantSlug,
    courseSlug,
    displayName: payload.displayName,
    body: payload.body,
    rating: payload.rating
  });

  return NextResponse.json(result);
}
