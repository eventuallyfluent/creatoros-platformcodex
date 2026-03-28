/* eslint-disable no-console */
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const tenantSeed = {
  slug: "perseus",
  name: "Perseus Arcane Academy",
  timezone: "America/New_York",
  defaultCurrency: "USD",
  storefront: {
    title: "A neutral, modern course platform for serious study and one-person digital businesses.",
    description:
      "Perseus is the first CreatorOS tenant and the replacement target for courses.perseusarcaneacademy.com."
  },
  featureFlags: ["custom_domains", "manual_payment_overrides", "review_bank"],
  courses: [
    {
      slug: "hermetic-foundations",
      title: "Hermetic Foundations",
      subtitle:
        "A serious entry point into disciplined magical training, symbolic literacy, and practical spiritual work.",
      instructorName: "Perseus",
      category: "Foundational Study",
      heroImageUrl:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
      audienceJson: [
        "Students seeking a structured beginning",
        "Practitioners replacing scattered occult content with a coherent path",
        "Entrepreneurs building disciplined spiritual practice"
      ],
      outcomesJson: [
        "Understand the logic behind core hermetic principles",
        "Build a repeatable study and ritual practice",
        "Move from theory-heavy consumption to deliberate implementation"
      ],
      curriculumJson: ["Mental training", "Elemental study", "Ritual structure", "Applied practice"],
      price: 297,
      modules: [
        {
          title: "Orientation and discipline",
          position: 1,
          lessons: [
            {
              id: "l1",
              title: "Why most students never build real practice",
              summary: "Set the operating mindset for serious long-term development.",
              lessonType: "video",
              estimatedMinutes: 24,
              sourceUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
              assetType: "video"
            },
            {
              id: "l2",
              title: "The structure of hermetic work",
              summary: "Understand how training layers and why sequence matters.",
              lessonType: "text",
              estimatedMinutes: 19
            }
          ]
        },
        {
          title: "Method and application",
          position: 2,
          lessons: [
            {
              id: "l3",
              title: "Turning doctrine into daily work",
              summary: "Translate abstract teaching into concrete routine.",
              lessonType: "video",
              estimatedMinutes: 31,
              sourceUrl: "https://www.youtube.com/embed/M7lc1UVf-VE",
              assetType: "video"
            },
            {
              id: "l4",
              title: "The first threshold of competence",
              summary: "Know what progress actually looks like in lived practice.",
              lessonType: "audio",
              estimatedMinutes: 17
            }
          ]
        }
      ]
    },
    {
      slug: "ritual-architecture",
      title: "Ritual Architecture",
      subtitle:
        "Design rituals with internal logic, symbolic integrity, and usable results rather than vague aesthetics.",
      instructorName: "Perseus",
      category: "Applied Practice",
      heroImageUrl:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
      audienceJson: [
        "Students ready to move past passive study",
        "Practitioners refining ritual design",
        "People rebuilding broken magical habits"
      ],
      outcomesJson: [
        "Build rituals that have structure and intent",
        "Avoid symbolic clutter and incoherent procedure",
        "Create repeatable ritual frameworks for real use"
      ],
      curriculumJson: ["Ritual logic", "Symbolic systems", "Sequencing", "Practical repetition"],
      price: 247,
      modules: [
        {
          title: "Ritual design principles",
          position: 1,
          lessons: [
            {
              id: "l5",
              title: "The anatomy of a functioning ritual",
              summary: "Separate atmosphere from actual operative structure.",
              lessonType: "video",
              estimatedMinutes: 22,
              sourceUrl: "https://www.youtube.com/embed/ysz5S6PUM-U",
              assetType: "video"
            },
            {
              id: "l6",
              title: "How to build repeatable ceremonial flow",
              summary: "Reduce inconsistency and build a stable working pattern.",
              lessonType: "text",
              estimatedMinutes: 15
            }
          ]
        }
      ]
    }
  ],
  collection: {
    slug: "perseus-core-path",
    title: "Perseus Core Path",
    subtitle: "A structured path through foundational study and practical development.",
    description:
      "A structured path through foundational study, ritual architecture, and disciplined practical development."
  }
};

async function clearTenantScope(tenantId) {
  const products = await prisma.product.findMany({
    where: { tenantId },
    include: {
      course: {
        include: {
          modules: {
            include: {
              lessons: true
            }
          }
        }
      },
      collection: true
    }
  });

  const courseIds = products.map((product) => product.course?.id).filter(Boolean);
  const collectionIds = products.map((product) => product.collection?.id).filter(Boolean);
  const moduleIds = products.flatMap((product) => product.course?.modules.map((module) => module.id) ?? []);
  const lessonIds = products.flatMap((product) =>
    product.course?.modules.flatMap((module) => module.lessons.map((lesson) => lesson.id)) ?? []
  );
  const orderIds = (await prisma.order.findMany({ where: { tenantId }, select: { id: true } })).map(
    (entry) => entry.id
  );

  await prisma.progressRecord.deleteMany({
    where: { lessonId: { in: lessonIds } }
  });
  await prisma.lessonAsset.deleteMany({
    where: { lessonId: { in: lessonIds } }
  });
  await prisma.lesson.deleteMany({
    where: { id: { in: lessonIds } }
  });
  await prisma.module.deleteMany({
    where: { id: { in: moduleIds } }
  });
  await prisma.courseCollectionMembership.deleteMany({
    where: {
      OR: [{ courseId: { in: courseIds } }, { collectionId: { in: collectionIds } }]
    }
  });
  await prisma.review.deleteMany({ where: { tenantId } });
  await prisma.payment.deleteMany({
    where: {
      OR: [{ tenantId }, { orderId: { in: orderIds } }]
    }
  });
  await prisma.orderItem.deleteMany({
    where: { orderId: { in: orderIds } }
  });
  await prisma.order.deleteMany({ where: { tenantId } });
  await prisma.enrollment.deleteMany({ where: { tenantId } });
  await prisma.entitlement.deleteMany({ where: { tenantId } });
  await prisma.customerProfile.deleteMany({ where: { tenantId } });
  await prisma.price.deleteMany({
    where: { offer: { tenantId } }
  });
  await prisma.offer.deleteMany({ where: { tenantId } });
  await prisma.collection.deleteMany({
    where: { id: { in: collectionIds } }
  });
  await prisma.course.deleteMany({
    where: { id: { in: courseIds } }
  });
  await prisma.featureFlag.deleteMany({ where: { tenantId } });
  await prisma.storefront.deleteMany({ where: { tenantId } });
  await prisma.product.deleteMany({ where: { tenantId } });
}

async function main() {
  const tenant = await prisma.tenant.upsert({
    where: { slug: tenantSeed.slug },
    update: {
      name: tenantSeed.name,
      status: "active",
      timezone: tenantSeed.timezone,
      defaultCurrency: tenantSeed.defaultCurrency
    },
    create: {
      slug: tenantSeed.slug,
      name: tenantSeed.name,
      status: "active",
      timezone: tenantSeed.timezone,
      defaultCurrency: tenantSeed.defaultCurrency
    }
  });

  await clearTenantScope(tenant.id);

  await prisma.storefront.create({
    data: {
      tenantId: tenant.id,
      title: tenantSeed.storefront.title,
      description: tenantSeed.storefront.description
    }
  });

  await prisma.featureFlag.createMany({
    data: tenantSeed.featureFlags.map((key) => ({
      tenantId: tenant.id,
      key,
      enabled: true
    }))
  });

  const createdProducts = [];

  for (const courseSeed of tenantSeed.courses) {
    const product = await prisma.product.create({
      data: {
        tenantId: tenant.id,
        slug: courseSeed.slug,
        type: "COURSE",
        title: courseSeed.title,
        subtitle: courseSeed.subtitle,
        publishState: "PUBLISHED",
        visibility: "PUBLIC",
        catalogVisible: true
      }
    });

    await prisma.course.create({
      data: {
        productId: product.id,
        instructorName: courseSeed.instructorName,
        category: courseSeed.category,
        heroImageUrl: courseSeed.heroImageUrl,
        audienceJson: courseSeed.audienceJson,
        outcomesJson: courseSeed.outcomesJson,
        curriculumJson: courseSeed.curriculumJson
      }
    });

    const offer = await prisma.offer.create({
      data: {
        tenantId: tenant.id,
        productId: product.id,
        name: `${courseSeed.title} main offer`,
        status: "active"
      }
    });

    await prisma.price.create({
      data: {
        offerId: offer.id,
        currency: "USD",
        amount: courseSeed.price
      }
    });

    const courseRecord = await prisma.course.findUnique({
      where: { productId: product.id }
    });

    for (const moduleSeed of courseSeed.modules) {
      const moduleRecord = await prisma.module.create({
        data: {
          courseId: courseRecord.id,
          title: moduleSeed.title,
          position: moduleSeed.position,
          publishState: "PUBLISHED"
        }
      });

      for (const [lessonIndex, lessonSeed] of moduleSeed.lessons.entries()) {
        const lessonRecord = await prisma.lesson.create({
          data: {
            id: lessonSeed.id,
            moduleId: moduleRecord.id,
            title: lessonSeed.title,
            summary: lessonSeed.summary,
            lessonType: lessonSeed.lessonType,
            position: lessonIndex + 1,
            publishState: "PUBLISHED",
            estimatedMinutes: lessonSeed.estimatedMinutes
          }
        });

        if (lessonSeed.sourceUrl && lessonSeed.assetType) {
          await prisma.lessonAsset.create({
            data: {
              lessonId: lessonRecord.id,
              assetType: lessonSeed.assetType,
              sourceUrl: lessonSeed.sourceUrl
            }
          });
        }
      }
    }

    createdProducts.push({
      productId: product.id,
      productSlug: product.slug,
      courseId: courseRecord.id
    });
  }

  const collectionProduct = await prisma.product.create({
    data: {
      tenantId: tenant.id,
      slug: tenantSeed.collection.slug,
      type: "COLLECTION",
      title: tenantSeed.collection.title,
      subtitle: tenantSeed.collection.subtitle,
      publishState: "PUBLISHED",
      visibility: "PUBLIC",
      catalogVisible: true
    }
  });

  const collectionRecord = await prisma.collection.create({
    data: {
      productId: collectionProduct.id,
      description: tenantSeed.collection.description
    }
  });

  for (const [index, courseProduct] of createdProducts.entries()) {
    await prisma.courseCollectionMembership.create({
      data: {
        courseId: courseProduct.courseId,
        collectionId: collectionRecord.id,
        position: index + 1,
        featured: index === 0
      }
    });
  }

  const customer = await prisma.customerProfile.create({
    data: {
      tenantId: tenant.id,
      email: "student@perseus.example",
      fullName: "Perseus Preview Student"
    }
  });

  for (const [index, courseProduct] of createdProducts.entries()) {
    const entitlement = await prisma.entitlement.create({
      data: {
        tenantId: tenant.id,
        customerProfileId: customer.id,
        productId: courseProduct.productId,
        sourceType: "seed_order",
        sourceRef: `seed-order-${index + 1}`,
        status: "active"
      }
    });

    await prisma.enrollment.create({
      data: {
        tenantId: tenant.id,
        entitlementId: entitlement.id,
        courseId: courseProduct.productId,
        status: "active"
      }
    });
  }

  const firstCourse = await prisma.product.findFirst({
    where: { tenantId: tenant.id, slug: "hermetic-foundations" },
    include: {
      course: {
        include: {
          modules: {
            include: {
              lessons: true
            }
          }
        }
      }
    }
  });

  const secondCourse = await prisma.product.findFirst({
    where: { tenantId: tenant.id, slug: "ritual-architecture" },
    include: {
      course: {
        include: {
          modules: {
            include: {
              lessons: true
            }
          }
        }
      }
    }
  });

  const firstCourseLessons = firstCourse.course.modules.flatMap((module) => module.lessons);
  const secondCourseLessons = secondCourse.course.modules.flatMap((module) => module.lessons);

  for (const lessonRecord of firstCourseLessons.slice(0, 3)) {
    await prisma.progressRecord.create({
      data: {
        lessonId: lessonRecord.id,
        customerProfileId: customer.id,
        progressPercent: 100,
        completedAt: new Date()
      }
    });
  }

  for (const lessonRecord of secondCourseLessons) {
    await prisma.progressRecord.create({
      data: {
        lessonId: lessonRecord.id,
        customerProfileId: customer.id,
        progressPercent: 100,
        completedAt: new Date()
      }
    });
  }

  const firstOrder = await prisma.order.create({
    data: {
      tenantId: tenant.id,
      customerProfileId: customer.id,
      status: "paid",
      currency: "USD",
      subtotalAmount: 297,
      totalAmount: 297
    }
  });

  await prisma.orderItem.create({
    data: {
      orderId: firstOrder.id,
      productId: createdProducts[0].productId,
      titleSnapshot: "Hermetic Foundations",
      amount: 297
    }
  });

  await prisma.payment.create({
    data: {
      tenantId: tenant.id,
      orderId: firstOrder.id,
      status: "SUCCEEDED",
      idempotencyKey: "seed-payment-1",
      amount: 297,
      currency: "USD"
    }
  });

  const secondOrder = await prisma.order.create({
    data: {
      tenantId: tenant.id,
      customerProfileId: customer.id,
      status: "pending",
      currency: "USD",
      subtotalAmount: 247,
      totalAmount: 247
    }
  });

  await prisma.orderItem.create({
    data: {
      orderId: secondOrder.id,
      productId: createdProducts[1].productId,
      titleSnapshot: "Ritual Architecture",
      amount: 247
    }
  });

  await prisma.payment.create({
    data: {
      tenantId: tenant.id,
      orderId: secondOrder.id,
      status: "PENDING",
      idempotencyKey: "seed-payment-2",
      amount: 247,
      currency: "USD"
    }
  });

  await prisma.review.createMany({
    data: [
      {
        tenantId: tenant.id,
        productId: createdProducts[0].productId,
        customerProfileId: customer.id,
        source: "COURSE_COMPLETION",
        moderationState: "APPROVED",
        rating: 5,
        body: "This felt serious without being inaccessible. The course gave me a structure I could actually keep.",
        displayName: "Daniel R.",
        featured: true
      },
      {
        tenantId: tenant.id,
        productId: createdProducts[0].productId,
        customerProfileId: customer.id,
        source: "SALES_PAGE",
        moderationState: "APPROVED",
        rating: 5,
        body: "The sales page made the promise clear, and the actual course delivered on it.",
        displayName: "Mara S."
      },
      {
        tenantId: tenant.id,
        productId: createdProducts[1].productId,
        customerProfileId: customer.id,
        source: "COURSE_COMPLETION",
        moderationState: "APPROVED",
        rating: 4,
        body: "It cut through the ornamental noise and gave me a much more disciplined way to approach ritual work.",
        displayName: "Elias T.",
        featured: true
      }
    ]
  });

  console.log(`Seeded tenant ${tenant.slug} with Perseus preview data.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
