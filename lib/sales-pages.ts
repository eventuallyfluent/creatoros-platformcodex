import { Course, SalesPage } from "@/lib/domain";

function totalMinutes(course: Course) {
  return course.modules.reduce(
    (courseSum, module) =>
      courseSum +
      module.lessons.reduce((lessonSum, lesson) => lessonSum + lesson.durationMinutes, 0),
    0
  );
}

export function createCourseSalesPage(course: Course): SalesPage {
  return {
    id: `sales-${course.slug}`,
    tenantSlug: course.tenantSlug,
    route: `/${course.tenantSlug}/courses/${course.slug}`,
    courseSlug: course.slug,
    sections: [
      {
        id: `${course.slug}-hero`,
        type: "hero",
        eyebrow: course.category,
        title: course.title,
        description: course.subtitle,
        stats: [
          { label: "Instructor", value: course.instructor },
          { label: "Modules", value: String(course.modules.length) },
          { label: "Hours", value: `${Math.ceil(totalMinutes(course) / 60)}h` }
        ]
      },
      {
        id: `${course.slug}-outcomes`,
        type: "outcomes",
        title: "What students will be able to do",
        items: course.outcomes
      },
      {
        id: `${course.slug}-curriculum`,
        type: "curriculum",
        title: "Curriculum at a glance",
        modules: course.modules.map((module) => ({
          title: module.title,
          lessonCount: module.lessons.length,
          totalMinutes: module.lessons.reduce(
            (sum, lesson) => sum + lesson.durationMinutes,
            0
          )
        }))
      },
      {
        id: `${course.slug}-reviews`,
        type: "reviews",
        title: "What verified students say",
        description:
          "Reviews from post-course completion prompts and verified sales-page submissions flow into one moderated review bank.",
        filter: {
          productSlug: course.slug
        }
      },
      {
        id: `${course.slug}-cta`,
        type: "cta",
        title: "Ready to enroll?",
        description:
          "Buy once, get immediate access after successful payment, and continue learning from any device.",
        buttonLabel: "Start learning"
      }
    ]
  };
}
