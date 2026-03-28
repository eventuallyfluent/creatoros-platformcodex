import { Tenant } from "@/lib/domain";
import { db, hasDatabaseUrl } from "@/lib/db";
import { getTenantBySlug as getMockTenantBySlug, tenants as mockTenants } from "@/lib/mock-data";
import { mapTenantRecordToDomain } from "@/lib/repositories/mappers";

// Current production-safe strategy:
// - use seeded in-memory data until the database-backed read models are fully wired
// - keep all app surfaces calling the repository boundary so the persistence swap is isolated

export async function listTenants(): Promise<Tenant[]> {
  if (!hasDatabaseUrl) {
    return mockTenants;
  }

  const records = await (db as any).tenant.findMany({
    include: {
      storefront: true,
      featureFlags: true,
      orders: {
        include: {
          items: {
            include: {
              product: true
            }
          },
          payments: true
        }
      },
      reviews: {
        include: {
          product: true
        }
      },
      enrollments: {
        include: {
          entitlement: true
        }
      },
      products: {
        include: {
          offers: {
            include: {
              prices: true
            }
          },
          course: {
            include: {
              modules: {
                include: {
                  lessons: {
                    include: {
                      assets: true,
                      progressRecords: true
                    }
                  }
                }
              }
            }
          },
          collection: {
            include: {
              courses: {
                include: {
                  course: {
                    include: {
                      product: true
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  });

  return records.map(mapTenantRecordToDomain);
}

export async function getTenantBySlug(tenantSlug: string): Promise<Tenant | null> {
  if (!hasDatabaseUrl) {
    return getMockTenantBySlug(tenantSlug);
  }

  const record = await (db as any).tenant.findUnique({
    where: {
      slug: tenantSlug
    },
    include: {
      storefront: true,
      featureFlags: true,
      orders: {
        include: {
          items: {
            include: {
              product: true
            }
          },
          payments: true
        }
      },
      reviews: {
        include: {
          product: true
        }
      },
      enrollments: {
        include: {
          entitlement: true
        }
      },
      products: {
        include: {
          offers: {
            include: {
              prices: true
            }
          },
          course: {
            include: {
              modules: {
                include: {
                  lessons: {
                    include: {
                      assets: true,
                      progressRecords: true
                    }
                  }
                }
              }
            }
          },
          collection: {
            include: {
              courses: {
                include: {
                  course: {
                    include: {
                      product: true
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  });

  return record ? mapTenantRecordToDomain(record) : null;
}
