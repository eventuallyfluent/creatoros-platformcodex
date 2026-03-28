import { notFound } from "next/navigation";

import { SalesPageView } from "@/components/sales-page";
import { PageFrame, TenantHeader } from "@/components/shell";
import { getCourse, getSalesPage } from "@/lib/queries";
import { getTenantBySlug } from "@/lib/repositories/tenants";

export default async function CourseSalesPage({
  params
}: {
  params: Promise<{ tenantSlug: string; courseSlug: string }>;
}) {
  const { tenantSlug, courseSlug } = await params;
  const tenant = await getTenantBySlug(tenantSlug);
  const course = await getCourse(tenantSlug, courseSlug);
  const salesPage = await getSalesPage(tenantSlug, courseSlug);

  if (!tenant || !course || !salesPage) {
    notFound();
  }

  return (
    <>
      <TenantHeader tenant={tenant} active="Courses" />
      <PageFrame>
        <SalesPageView tenantSlug={tenantSlug} course={course} salesPage={salesPage} />
      </PageFrame>
    </>
  );
}
