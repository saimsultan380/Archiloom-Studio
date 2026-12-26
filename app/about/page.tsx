import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { PageBreadcrumbs } from "@/components/PageBreadcrumbs";
import { Process } from "@/components/Process";
import { Team } from "@/components/Team";
import { about } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About us — Archiloom Studio",
  description:
    "Founded by Zahid Naveed in 2024, Archiloom Studio brings together architects, interior designers, and technical professionals delivering 800+ projects worldwide.",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <main id="main" className="pt-[72px]">
      <PageBreadcrumbs items={[{ name: "About", path: "/about/" }]} />
      <section className="relative overflow-hidden bg-charcoal text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/about-banner.webp"
            alt="Archiloom Studio design team and global architectural portfolio"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/80 to-charcoal/40" />
        </div>
        <Container className="relative py-20 md:py-28 lg:py-32">
          <div className="max-w-xl">
            <p className="font-display text-[12px] font-semibold tracking-[0.16em] text-white/75 uppercase">
              About
            </p>
            <h1 className="mt-4 font-display text-[clamp(42px,5.2vw,72px)] font-bold leading-[1.02] tracking-[-0.04em]">
              About <span className="text-signal">us</span>
            </h1>
            <span className="mt-5 block h-[3px] w-10 bg-signal" aria-hidden />
            <p className="mt-6 text-[17px] leading-[1.6] text-white/85">
              Archiloom Studio brings together architects, interior designers, and technical professionals to deliver architectural outsourcing, design, documentation, and visualization services worldwide.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 text-charcoal md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="flex items-center gap-3 font-display text-[12px] font-semibold tracking-[0.16em] text-n-700 uppercase">
                <span className="h-[2px] w-6 bg-signal" aria-hidden />
                Our Story
              </p>
              <h2 className="mt-4 font-display text-[clamp(30px,3.6vw,44px)] font-bold leading-[1.1] tracking-[-0.03em]">
                Built on Experience.
                <span className="block">
                  United by <span className="text-signal">Design.</span>
                </span>
              </h2>
            </div>
            <div className="space-y-5 text-[16px] leading-[1.7] text-n-700 lg:col-span-7">
              <p>
                Founded by <strong className="font-semibold text-charcoal">Zahid Naveed in 2024</strong>, Archiloom Studio brings together a team of architects, interior designers, and technical professionals under one name, united by a shared vision of delivering reliable architectural and design solutions worldwide.
              </p>
              <p>
                While Archiloom was established as a unified studio in 2024, our team&apos;s professional journey dates back to <strong className="font-semibold text-charcoal">2016</strong>. Combining years of individual experience and expertise, we have contributed to <strong className="font-semibold text-charcoal">1000+ projects</strong> across international markets, covering architecture, interior design, technical documentation, and 3D visualization.
              </p>
              <p>
                At our core, we operate as an <strong className="font-semibold text-charcoal">architectural outsourcing and production partner</strong>, helping architecture studios, contractors, and developers extend their capabilities, manage workloads, and deliver projects with confidence. We integrate into existing teams and workflows, providing flexible technical and creative support whenever additional expertise or production capacity is needed.
              </p>
              <p>
                Beyond outsourcing partnerships, we also work directly with individual clients, property owners, and businesses on standalone projects — offering the same level of creativity, technical expertise, and attention to detail.
              </p>
              <p>
                From early concepts and space planning to architectural drawings, interior development, 3D modeling, and photorealistic visualization, we support projects at every stage, adapting our involvement to each client&apos;s requirements.
              </p>
              <p>
                Our approach is built on thoughtful design, clear communication, structured workflows, and dependable delivery. Whether serving as an extension of an established design practice or leading an individual project from concept to completion, we bring together the right people and expertise to turn ideas into reality.
              </p>
              <p className="border-l-[3px] border-signal pl-5 font-display text-[17px] font-semibold leading-[1.5] text-charcoal">
                At Archiloom Studio, we don&apos;t just deliver design services. We build partnerships that help projects and businesses move forward.
              </p>
            </div>
          </div>
        </Container>

        <Container className="mt-16 border-t border-n-300 pt-12">
          <div className="grid gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <p className="flex items-center gap-3 font-display text-[12px] font-semibold tracking-[0.16em] text-n-700 uppercase">
                <span className="h-[2px] w-6 bg-signal" aria-hidden />
                Mission
              </p>
              <h2 className="mt-4 font-display text-[clamp(24px,2.6vw,32px)] font-bold tracking-[-0.03em]">
                Design with Purpose. Deliver with Precision.
              </h2>
              <p className="mt-4 text-[16px] leading-[1.7] text-n-700">
                To empower architecture and construction professionals through dependable outsourcing, innovative design, precise technical documentation, and immersive visualizations — while creating meaningful spaces and lasting value for every client.
              </p>
            </div>
            <div className="md:border-l md:border-n-300 md:pl-12">
              <p className="flex items-center gap-3 font-display text-[12px] font-semibold tracking-[0.16em] text-n-700 uppercase">
                <span className="h-[2px] w-6 bg-signal" aria-hidden />
                Vision
              </p>
              <h2 className="mt-4 font-display text-[clamp(24px,2.6vw,32px)] font-bold tracking-[-0.03em]">
                A Global Partner for Better Design.
              </h2>
              <p className="mt-4 text-[16px] leading-[1.7] text-n-700">
                {about.vision}
              </p>
            </div>
          </div>
        </Container>
      </section>
      <Process />
      <Team />
      <section className="bg-n-100 py-16 md:py-20">
        <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="font-display text-[12px] font-semibold tracking-[0.16em] text-n-700 uppercase">
              Next
            </p>
            <h2 className="mt-4 font-display text-[clamp(32px,4vw,48px)] font-bold leading-[1.05] tracking-[-0.03em]">
              Tell us about the <span className="title-accent">site</span>.
            </h2>
          </div>
          <Button href="/contact/">Let&apos;s Collaborate</Button>
        </Container>
      </section>
    </main>
  );
}
