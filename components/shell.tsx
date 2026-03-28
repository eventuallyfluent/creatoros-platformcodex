import Link from "next/link";
import { ReactNode } from "react";

import { Tenant } from "@/lib/domain";
import { cn } from "@/lib/utils";

export function TenantHeader({
  tenant,
  active,
  admin
}: {
  tenant: Tenant;
  active?: string;
  admin?: boolean;
}) {
  const base = admin ? `/${tenant.slug}/admin` : `/${tenant.slug}`;
  const links = admin
    ? [
        { href: base, label: "Overview" },
        { href: `${base}/catalog`, label: "Catalog" },
        { href: `${base}/reviews`, label: "Reviews" },
        { href: `${base}/imports`, label: "Imports" }
      ]
    : [
        { href: base, label: "Home" },
        { href: `${base}/courses`, label: "Courses" },
        { href: `${base}/collections`, label: "Collections" },
        { href: `${base}/learn`, label: "Student" }
      ];

  return (
    <header className="sticky top-0 z-20 border-b border-ink/8 bg-white/78 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-ember">
            {admin ? "Tenant Admin" : "CreatorOS"}
          </p>
          <p className="font-[var(--font-display)] text-2xl">{tenant.name}</p>
        </div>
        <nav className="hidden gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium text-slate transition hover:text-ink",
                active === link.label && "text-ink"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function PlatformHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-ink/8 bg-white/78 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-ember">
            Platform Admin
          </p>
          <p className="font-[var(--font-display)] text-2xl">CreatorOS Control Plane</p>
        </div>
        <nav className="hidden gap-6 md:flex">
          <Link href="/platform" className="text-sm font-medium text-ink">
            Tenants
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function PageFrame({
  children,
  muted = false
}: {
  children: ReactNode;
  muted?: boolean;
}) {
  return (
    <main
      className={cn(
        "mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10",
        muted && "text-slate"
      )}
    >
      {children}
    </main>
  );
}

export function WorkspaceShell({
  label,
  title,
  description,
  sidebar,
  children,
  accent = "platform"
}: {
  label: string;
  title: string;
  description: string;
  sidebar: Array<{ href?: string; label: string; meta?: string; active?: boolean }>;
  children: ReactNode;
  accent?: "platform" | "tenant" | "student";
}) {
  const accentClass =
    accent === "platform"
      ? "text-emerald-500"
      : accent === "student"
        ? "text-sky-600"
        : "text-ember";

  return (
    <main className="mx-auto grid max-w-7xl gap-8 px-6 py-8 lg:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="rounded-panel border border-white/70 bg-white/82 p-5 shadow-panel">
        <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${accentClass}`}>
          {label}
        </p>
        <h1 className="mt-3 font-[var(--font-display)] text-3xl leading-tight text-ink">
          {title}
        </h1>
        <p className="mt-3 text-sm leading-7 text-slate">{description}</p>
        <nav className="mt-8 space-y-2">
          {sidebar.map((item) => {
            const className = cn(
              "flex items-center justify-between rounded-2xl px-3 py-3 text-sm transition",
              item.active
                ? "bg-ink text-white"
                : "text-slate hover:bg-sand hover:text-ink"
            );

            if (item.href) {
              return (
                <Link key={`${item.label}-${item.href}`} href={item.href} className={className}>
                  <span>{item.label}</span>
                  {item.meta ? <span className="text-xs opacity-70">{item.meta}</span> : null}
                </Link>
              );
            }

            return (
              <div key={item.label} className={className}>
                <span>{item.label}</span>
                {item.meta ? <span className="text-xs opacity-70">{item.meta}</span> : null}
              </div>
            );
          })}
        </nav>
      </aside>
      <section className="space-y-6">{children}</section>
    </main>
  );
}

export function SectionCard({
  title,
  description,
  children,
  className
}: {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("rounded-panel border border-white/70 bg-white p-6 shadow-panel", className)}>
      <div className="mb-5 space-y-2">
        <h2 className="font-[var(--font-display)] text-3xl text-ink">{title}</h2>
        {description ? <p className="max-w-3xl text-sm leading-7 text-slate">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}
