import { Course, Tenant } from "@/lib/domain";
import { createCourseSalesPage } from "@/lib/sales-pages";

const acmeCourses: Course[] = [
  {
    id: "course-hermetic-foundations",
    tenantSlug: "perseus",
    slug: "hermetic-foundations",
    title: "Hermetic Foundations",
    subtitle:
      "A serious entry point into disciplined magical training, symbolic literacy, and practical spiritual work.",
    instructor: "Perseus",
    category: "Foundational Study",
    heroImage:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    audience: [
      "Students seeking a structured beginning",
      "Practitioners replacing scattered occult content with a coherent path",
      "Entrepreneurs building disciplined spiritual practice"
    ],
    outcomes: [
      "Understand the logic behind core hermetic principles",
      "Build a repeatable study and ritual practice",
      "Move from theory-heavy consumption to deliberate implementation"
    ],
    curriculumHighlights: [
      "Mental training",
      "Elemental study",
      "Ritual structure",
      "Applied practice"
    ],
    price: 297,
    currency: "USD",
    publishState: "published",
    visibility: "public",
    catalogVisible: true,
    collectionSlugs: ["perseus-core-path"],
    modules: [
      {
        id: "m1",
        title: "Orientation and discipline",
        position: 1,
        lessons: [
          {
            id: "l1",
            title: "Why most students never build real practice",
            type: "video",
            summary: "Set the operating mindset for serious long-term development.",
            embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
            durationMinutes: 24,
            position: 1
          },
          {
            id: "l2",
            title: "The structure of hermetic work",
            type: "text",
            summary: "Understand how training layers and why sequence matters.",
            durationMinutes: 19,
            position: 2
          }
        ]
      },
      {
        id: "m2",
        title: "Method and application",
        position: 2,
        lessons: [
          {
            id: "l3",
            title: "Turning doctrine into daily work",
            type: "video",
            summary: "Translate abstract teaching into concrete routine.",
            embedUrl: "https://www.youtube.com/embed/M7lc1UVf-VE",
            durationMinutes: 31,
            position: 1
          },
          {
            id: "l4",
            title: "The first threshold of competence",
            type: "audio",
            summary: "Know what progress actually looks like in lived practice.",
            durationMinutes: 17,
            position: 2
          }
        ]
      }
    ]
  },
  {
    id: "course-ritual-architecture",
    tenantSlug: "perseus",
    slug: "ritual-architecture",
    title: "Ritual Architecture",
    subtitle:
      "Design rituals with internal logic, symbolic integrity, and usable results rather than vague aesthetics.",
    instructor: "Perseus",
    category: "Applied Practice",
    heroImage:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    audience: [
      "Students ready to move past passive study",
      "Practitioners refining ritual design",
      "People rebuilding broken magical habits"
    ],
    outcomes: [
      "Build rituals that have structure and intent",
      "Avoid symbolic clutter and incoherent procedure",
      "Create repeatable ritual frameworks for real use"
    ],
    curriculumHighlights: [
      "Ritual logic",
      "Symbolic systems",
      "Sequencing",
      "Practical repetition"
    ],
    price: 247,
    currency: "USD",
    publishState: "published",
    visibility: "public",
    catalogVisible: true,
    collectionSlugs: ["perseus-core-path"],
    modules: [
      {
        id: "m3",
        title: "Ritual design principles",
        position: 1,
        lessons: [
          {
            id: "l5",
            title: "The anatomy of a functioning ritual",
            type: "video",
            summary: "Separate atmosphere from actual operative structure.",
            embedUrl: "https://www.youtube.com/embed/ysz5S6PUM-U",
            durationMinutes: 22,
            position: 1
          },
          {
            id: "l6",
            title: "How to build repeatable ceremonial flow",
            type: "text",
            summary: "Reduce inconsistency and build a stable working pattern.",
            durationMinutes: 15,
            position: 2
          }
        ]
      }
    ]
  }
];

export const tenants: Tenant[] = [
  {
    id: "tenant-perseus",
    slug: "perseus",
    name: "Perseus Arcane Academy",
    heroTagline: "A neutral, modern course platform for serious study and one-person digital businesses.",
    description:
      "Perseus is the first CreatorOS tenant and the replacement target for courses.perseusarcaneacademy.com. The storefront should feel clean, premium, direct, and built for founder-led education businesses.",
    theme: {
      primary: "#0F172A",
      secondary: "#475569",
      accent: "#2563EB",
      background: "#F6F7FB",
      surface: "#FFFFFF",
      foreground: "#0F172A"
    },
    navigation: ["Home", "Courses", "Collections", "About", "Login"],
    courses: acmeCourses,
    collections: [
      {
        id: "collection-perseus-core-path",
        tenantSlug: "perseus",
        slug: "perseus-core-path",
        title: "Perseus Core Path",
        description:
          "A structured path through foundational study, ritual architecture, and disciplined practical development.",
        courseSlugs: ["hermetic-foundations", "ritual-architecture"],
        publishState: "published"
      }
    ],
    salesPages: acmeCourses.map(createCourseSalesPage),
    reviews: [
      {
        id: "review-1",
        tenantSlug: "perseus",
        productSlug: "hermetic-foundations",
        source: "course_completion",
        rating: 5,
        body: "This felt serious without being inaccessible. The course gave me a structure I could actually keep.",
        displayName: "Daniel R.",
        role: "Student",
        featured: true,
        moderationState: "approved",
        submittedAt: "2026-03-20T08:15:00.000Z"
      },
      {
        id: "review-2",
        tenantSlug: "perseus",
        productSlug: "hermetic-foundations",
        source: "sales_page",
        rating: 5,
        body: "The sales page made the promise clear, and the actual course delivered on it.",
        displayName: "Mara S.",
        role: "Verified buyer",
        featured: false,
        moderationState: "approved",
        submittedAt: "2026-03-22T10:00:00.000Z"
      },
      {
        id: "review-3",
        tenantSlug: "perseus",
        productSlug: "ritual-architecture",
        source: "course_completion",
        rating: 4,
        body: "It cut through the ornamental noise and gave me a much more disciplined way to approach ritual work.",
        displayName: "Elias T.",
        role: "Practitioner",
        featured: true,
        moderationState: "approved",
        submittedAt: "2026-03-25T13:45:00.000Z"
      }
    ],
    enrollments: [
      {
        id: "enrollment-1",
        productSlug: "hermetic-foundations",
        progressPercent: 72,
        currentLessonTitle: "Turning doctrine into daily work",
        entitlementStatus: "active"
      },
      {
        id: "enrollment-2",
        productSlug: "ritual-architecture",
        progressPercent: 100,
        currentLessonTitle: "How to build repeatable ceremonial flow",
        entitlementStatus: "active"
      }
    ],
    orders: [
      {
        id: "order-1",
        productSlug: "hermetic-foundations",
        amount: 297,
        currency: "USD",
        paymentStatus: "succeeded",
        createdAt: "2026-03-18T11:00:00.000Z"
      },
      {
        id: "order-2",
        productSlug: "ritual-architecture",
        amount: 247,
        currency: "USD",
        paymentStatus: "pending",
        createdAt: "2026-03-27T07:15:00.000Z"
      }
    ],
    platformFlags: ["custom_domains", "manual_payment_overrides", "review_bank"]
  }
];

export function getTenantBySlug(slug: string) {
  return tenants.find((tenant) => tenant.slug === slug) ?? null;
}
