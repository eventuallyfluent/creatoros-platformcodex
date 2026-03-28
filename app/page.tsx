import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center gap-8 px-6 py-16">
      <div className="max-w-3xl space-y-6">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-ember">
          CreatorOS
        </p>
        <h1 className="font-[var(--font-display)] text-5xl leading-tight text-ink sm:text-6xl">
          Greenfield multi-tenant SaaS foundation for creator commerce.
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-slate">
          This workspace now contains the initial platform skeleton: Prisma domain
          model, tenant-scoped public storefront, student experience, tenant
          admin, platform admin, review bank flows, and canonical course sales
          page generation.
        </p>
      </div>
      <div className="flex flex-wrap gap-4">
        <Link
          href="/perseus"
          className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white"
        >
          Open Perseus storefront
        </Link>
        <Link
          href="/perseus/admin"
          className="rounded-full border border-ink/15 bg-white px-6 py-3 text-sm font-semibold text-ink"
        >
          Open Perseus admin
        </Link>
        <Link
          href="/platform"
          className="rounded-full border border-ink/15 bg-white px-6 py-3 text-sm font-semibold text-ink"
        >
          Open platform admin
        </Link>
        <Link
          href="/status"
          className="rounded-full border border-ink/15 bg-white px-6 py-3 text-sm font-semibold text-ink"
        >
          Deployment status
        </Link>
      </div>
    </main>
  );
}
