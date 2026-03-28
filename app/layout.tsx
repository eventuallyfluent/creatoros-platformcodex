import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "CreatorOS",
  description: "Production-grade white-label SaaS for creator businesses."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-[var(--font-body)] text-ink">{children}</body>
    </html>
  );
}
