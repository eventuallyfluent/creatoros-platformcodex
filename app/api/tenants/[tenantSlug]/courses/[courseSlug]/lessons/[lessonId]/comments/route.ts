import { NextResponse } from "next/server";
import { z } from "zod";

import { createLessonComment, listLessonComments } from "@/lib/repositories/learning";

const commentSchema = z.object({
  displayName: z.string().min(1).max(80),
  body: z.string().min(3).max(5000)
});

export async function GET(
  _request: Request,
  context: { params: Promise<{ tenantSlug: string; courseSlug: string; lessonId: string }> }
) {
  const { tenantSlug, courseSlug, lessonId } = await context.params;
  const comments = await listLessonComments(tenantSlug, courseSlug, lessonId);
  return NextResponse.json({ comments });
}

export async function POST(
  request: Request,
  context: { params: Promise<{ tenantSlug: string; courseSlug: string; lessonId: string }> }
) {
  const { tenantSlug, courseSlug, lessonId } = await context.params;
  const payload = commentSchema.parse(await request.json());

  const comment = await createLessonComment({
    tenantSlug,
    courseSlug,
    lessonId,
    displayName: payload.displayName,
    body: payload.body
  });

  return NextResponse.json({ comment });
}
