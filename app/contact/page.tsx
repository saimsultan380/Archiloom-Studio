import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactHub } from "@/components/ContactHub";
import { PageBreadcrumbs } from "@/components/PageBreadcrumbs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact — Archiloom Studio",
  description:
    "Request a quote from Archiloom Studio. Share your architectural, interior design, or outsourcing requirements — we reply with a clear next step.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <main id="main" className="pt-[72px]">
      <PageBreadcrumbs items={[{ name: "Contact", path: "/contact/" }]} />
      <Suspense fallback={<div className="h-[720px] bg-charcoal" aria-hidden />}>
        <ContactHub />
      </Suspense>
    </main>
  );
}
