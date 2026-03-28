"use client";

import { useState } from "react";

import { LessonComment } from "@/lib/domain";

export function LessonInteractions({
  tenantSlug,
  courseSlug,
  lessonId,
  isFinalLesson,
  initialComments
}: {
  tenantSlug: string;
  courseSlug: string;
  lessonId: string;
  isFinalLesson: boolean;
  initialComments: LessonComment[];
}) {
  const [comments, setComments] = useState(initialComments);
  const [displayName, setDisplayName] = useState("");
  const [commentBody, setCommentBody] = useState("");
  const [reviewName, setReviewName] = useState("");
  const [reviewBody, setReviewBody] = useState("");
  const [rating, setRating] = useState(5);
  const [progressState, setProgressState] = useState<"idle" | "completed">("idle");
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [commentPending, setCommentPending] = useState(false);
  const [reviewPending, setReviewPending] = useState(false);

  async function handleCommentSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCommentPending(true);

    const response = await fetch(
      `/api/tenants/${tenantSlug}/courses/${courseSlug}/lessons/${lessonId}/comments`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          displayName,
          body: commentBody
        })
      }
    );

    const data = await response.json();

    if (response.ok) {
      setComments((current) => [data.comment, ...current]);
      setDisplayName("");
      setCommentBody("");
    }

    setCommentPending(false);
  }

  async function handleMarkComplete() {
    const response = await fetch(
      `/api/tenants/${tenantSlug}/courses/${courseSlug}/lessons/${lessonId}/progress`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          progressPercent: 100
        })
      }
    );

    const data = await response.json();

    if (response.ok) {
      setProgressState("completed");
      if (data.shouldPromptReview || isFinalLesson) {
        setReviewOpen(true);
      }
    }
  }

  async function handleReviewSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setReviewPending(true);

    const response = await fetch(`/api/tenants/${tenantSlug}/courses/${courseSlug}/reviews`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        displayName: reviewName,
        body: reviewBody,
        rating
      })
    });

    if (response.ok) {
      setReviewSubmitted(true);
      setReviewOpen(false);
      setReviewName("");
      setReviewBody("");
    }

    setReviewPending(false);
  }

  return (
    <div className="space-y-6">
      <div className="rounded-panel border border-white/70 bg-white/86 p-6 shadow-panel">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-ink">Progress action</p>
            <p className="mt-2 text-sm leading-7 text-slate">
              Mark this lesson complete to persist progress and trigger the review flow on the final lesson.
            </p>
          </div>
          <button
            type="button"
            onClick={handleMarkComplete}
            className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-white"
          >
            {progressState === "completed" ? "Completed" : "Mark complete"}
          </button>
        </div>
      </div>

      <div className="rounded-panel border border-white/70 bg-white/86 p-6 shadow-panel">
        <p className="text-sm font-semibold text-ink">Comments</p>
        <div className="mt-4 space-y-4">
          {comments.map((comment) => (
            <article key={comment.id} className="border-t border-ink/10 pt-4">
              <div className="flex items-center justify-between">
                <p className="font-medium text-ink">{comment.displayName}</p>
                <p className="text-xs uppercase tracking-[0.18em] text-slate">
                  {comment.createdAt}
                </p>
              </div>
              <p className="mt-2 text-sm leading-7 text-slate">{comment.body}</p>
            </article>
          ))}
        </div>

        <form onSubmit={handleCommentSubmit} className="mt-6 grid gap-3 border-t border-ink/10 pt-4">
          <input
            value={displayName}
            onChange={(event) => setDisplayName(event.target.value)}
            placeholder="Your name"
            className="rounded-2xl border border-ink/10 px-4 py-3 text-sm outline-none focus:border-ink/30"
            required
          />
          <textarea
            value={commentBody}
            onChange={(event) => setCommentBody(event.target.value)}
            placeholder="Add a comment"
            className="min-h-[120px] rounded-2xl border border-ink/10 px-4 py-3 text-sm outline-none focus:border-ink/30"
            required
          />
          <button
            type="submit"
            disabled={commentPending}
            className="w-fit rounded-full bg-ink px-5 py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            {commentPending ? "Posting..." : "Post comment"}
          </button>
        </form>
      </div>

      {(reviewOpen || reviewSubmitted) && isFinalLesson ? (
        <div className="rounded-panel border border-emerald-200 bg-emerald-50 p-6 shadow-panel">
          {reviewSubmitted ? (
            <div className="space-y-2">
              <p className="font-semibold text-ink">Review submitted</p>
              <p className="text-sm leading-7 text-slate">
                Your review has been sent to the review bank and is awaiting moderation.
              </p>
            </div>
          ) : (
            <form onSubmit={handleReviewSubmit} className="grid gap-3">
              <div>
                <p className="font-semibold text-ink">Final lesson review</p>
                <p className="mt-2 text-sm leading-7 text-slate">
                  This review feeds the shared review bank used on the sales page and future placements.
                </p>
              </div>
              <input
                value={reviewName}
                onChange={(event) => setReviewName(event.target.value)}
                placeholder="Your display name"
                className="rounded-2xl border border-emerald-200 px-4 py-3 text-sm outline-none"
                required
              />
              <select
                value={rating}
                onChange={(event) => setRating(Number(event.target.value))}
                className="rounded-2xl border border-emerald-200 px-4 py-3 text-sm outline-none"
              >
                {[5, 4, 3, 2, 1].map((value) => (
                  <option key={value} value={value}>
                    {value} stars
                  </option>
                ))}
              </select>
              <textarea
                value={reviewBody}
                onChange={(event) => setReviewBody(event.target.value)}
                placeholder="What did this course do well?"
                className="min-h-[140px] rounded-2xl border border-emerald-200 px-4 py-3 text-sm outline-none"
                required
              />
              <button
                type="submit"
                disabled={reviewPending}
                className="w-fit rounded-full bg-ink px-5 py-2 text-sm font-semibold text-white disabled:opacity-50"
              >
                {reviewPending ? "Submitting..." : "Submit review"}
              </button>
            </form>
          )}
        </div>
      ) : null}
    </div>
  );
}
