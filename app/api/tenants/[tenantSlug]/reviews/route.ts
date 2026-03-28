import { NextResponse } from "next/server";
import { z } from "zod";

const reviewSchema = z.object({
  productSlug: z.string().min(1),
  source: z.enum(["sales_page", "course_completion"]),
  rating: z.number().int().min(1).max(5),
  body: z.string().min(20),
  displayName: z.string().min(1)
});

export async function POST(request: Request) {
  const payload = reviewSchema.parse(await request.json());

  return NextResponse.json({
    message:
      "Review accepted into the centralized review bank. Moderation state defaults to pending.",
    review: {
      ...payload,
      moderationState: "pending"
    }
  });
}
