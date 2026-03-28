import { NextResponse } from "next/server";
import { z } from "zod";

import { markLessonProgress } from "@/lib/repositories/learning";

const progressSchema = z.object({
  progressPercent: z.number().int().min(0).max(100).default(100)
});

export async function POST(
  request: Request,
  context: { params: Promise<{ tenantSlug: string; courseSlug: string; lessonId: string }> }
) {
  const { tenantSlug, courseSlug, lessonId } = await context.params;
  const payload = progressSchema.parse(await request.json());

  const result = await markLessonProgress({
    tenantSlug,
    courseSlug,
    lessonId,
    progressPercent: payload.progressPercent
  });

  return NextResponse.json(result);
}
