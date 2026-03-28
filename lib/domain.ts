export type PublishState = "draft" | "scheduled" | "published" | "archived";
export type VisibilityState = "public" | "unlisted" | "internal";
export type ProductType =
  | "course"
  | "collection"
  | "bundle"
  | "membership"
  | "download";
export type ReviewSource = "sales_page" | "course_completion" | "migration";
export type ReviewModerationState = "pending" | "approved" | "rejected";
export type PaymentStatus =
  | "initiated"
  | "pending"
  | "authorized"
  | "succeeded"
  | "failed"
  | "refunded";

export type ThemeTokens = {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  foreground: string;
};

export type Review = {
  id: string;
  tenantSlug: string;
  productSlug: string;
  source: ReviewSource;
  rating: number;
  body: string;
  displayName: string;
  role?: string;
  featured: boolean;
  moderationState: ReviewModerationState;
  submittedAt: string;
};

export type LessonComment = {
  id: string;
  tenantSlug: string;
  courseSlug: string;
  lessonId: string;
  displayName: string;
  body: string;
  createdAt: string;
};

export type Lesson = {
  id: string;
  title: string;
  type: "video" | "text" | "audio" | "download";
  summary: string;
  embedUrl?: string;
  durationMinutes: number;
  position: number;
};

export type Module = {
  id: string;
  title: string;
  position: number;
  lessons: Lesson[];
};

export type PageSection =
  | {
      id: string;
      type: "hero";
      eyebrow: string;
      title: string;
      description: string;
      stats: Array<{ label: string; value: string }>;
    }
  | {
      id: string;
      type: "outcomes";
      title: string;
      items: string[];
    }
  | {
      id: string;
      type: "curriculum";
      title: string;
      modules: Array<{ title: string; lessonCount: number; totalMinutes: number }>;
    }
  | {
      id: string;
      type: "reviews";
      title: string;
      description: string;
      filter: {
        productSlug: string;
        featuredOnly?: boolean;
      };
    }
  | {
      id: string;
      type: "cta";
      title: string;
      description: string;
      buttonLabel: string;
    };

export type Course = {
  id: string;
  tenantSlug: string;
  slug: string;
  title: string;
  subtitle: string;
  instructor: string;
  category: string;
  heroImage: string;
  audience: string[];
  outcomes: string[];
  curriculumHighlights: string[];
  price: number;
  currency: string;
  publishState: PublishState;
  visibility: VisibilityState;
  catalogVisible: boolean;
  collectionSlugs: string[];
  modules: Module[];
};

export type Collection = {
  id: string;
  tenantSlug: string;
  slug: string;
  title: string;
  description: string;
  courseSlugs: string[];
  publishState: PublishState;
};

export type SalesPage = {
  id: string;
  tenantSlug: string;
  route: string;
  courseSlug: string;
  sections: PageSection[];
};

export type Enrollment = {
  id: string;
  productSlug: string;
  progressPercent: number;
  currentLessonTitle: string;
  entitlementStatus: "active" | "pending" | "revoked";
};

export type Order = {
  id: string;
  productSlug: string;
  amount: number;
  currency: string;
  paymentStatus: PaymentStatus;
  createdAt: string;
};

export type Tenant = {
  id: string;
  slug: string;
  name: string;
  heroTagline: string;
  description: string;
  theme: ThemeTokens;
  navigation: string[];
  courses: Course[];
  collections: Collection[];
  salesPages: SalesPage[];
  reviews: Review[];
  enrollments: Enrollment[];
  orders: Order[];
  platformFlags: string[];
};
