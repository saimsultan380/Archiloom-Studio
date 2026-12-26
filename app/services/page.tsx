import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/Container";
import { PageBreadcrumbs } from "@/components/PageBreadcrumbs";
import { ServicesExtras } from "@/components/ServicesExtras";
import { ServicesGrid } from "@/components/ServicesGrid";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services — Archiloom Studio",
  description:
    "Architecture, interiors, Revit drafting, permit sets, 3D modeling, rendering and architectural animation from Archiloom Studio.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <main id="main" className="pt-[72px]">
      <PageBreadcrumbs items={[{ name: "Services", path: "/services/" }]} />
      <section className="relative overflow-hidden bg-charcoal text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/services-banner.webp"
            alt="Archiloom Studio architectural, interior and 3D visualization showcase"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/80 to-charcoal/45" />
        </div>
        <Container className="relative py-20 md:py-28 lg:py-32">
          <div className="max-w-3xl">
            <p className="font-display text-[12px] font-semibold tracking-[0.16em] text-white/75 uppercase">
              Services
            </p>
            <h1 className="mt-4 font-display text-[clamp(36px,4.8vw,64px)] font-bold leading-[1.04] tracking-[-0.04em]">
              Architectural Service
              <span className="mt-1 block">
                <span className="text-signal">Archiloom Studio</span>{" "}
                <span className="text-action">Offering</span>
              </span>
            </h1>
            <span className="mt-5 block h-[3px] w-10 bg-signal" aria-hidden />
            <p className="mt-6 max-w-xl text-[17px] leading-[1.6] text-white/85">
              Design and documentation for homeowners, developers, contractors and AEC firms.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-display text-[clamp(18px,2.2vw,24px)] font-bold tracking-[-0.02em]">
              <span>
                <span className="text-signal">+1000</span> Projects
              </span>
              <span className="text-white/40" aria-hidden>—</span>
              <span>
                <span className="text-action">+30</span> Countries
              </span>
              <span className="text-white/40" aria-hidden>—</span>
              <span>
                <span className="text-signal">4</span> Continents
              </span>
            </div>
          </div>
        </Container>
      </section>
      <ServicesGrid showHeading={false} />
      <ServicesExtras />
    </main>
  );
}
