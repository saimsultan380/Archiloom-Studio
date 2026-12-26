import Image from "next/image";
import { Container } from "@/components/Container";
import { MapBackdrop } from "@/components/MapBackdrop";
import { SectionHeading } from "@/components/SectionLabel";

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-charcoal py-16 text-white md:py-24 lg:py-32">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-80" aria-hidden />
      <MapBackdrop place="right" />
      <Container className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading label="About" title={<>About <span className="title-accent">us</span></>} tone="dark" />
            <div className="relative mt-8 aspect-[16/10] overflow-hidden border border-white/15">
              <Image
                src="/images/about-studio.webp"
                alt="Archiloom Studio architects collaborating around plans and 3D models"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </div>
          </div>
          <div className="border-white/15 lg:col-span-7 lg:border-l lg:pl-12">
            <div className="max-w-2xl space-y-6 text-[19px] leading-[1.65] text-white/90 sm:text-[21px]">
              <p>
                <span className="font-semibold text-signal">Archiloom Studio</span> brings together architects, interior designers, and technical professionals to deliver architectural outsourcing, design, documentation, and visualization services worldwide.
              </p>
              <p>
                Established in <span className="font-semibold text-action">2024</span>, our studio builds on a team&apos;s professional experience dating back to <span className="font-semibold text-action">2016</span>, with over <span className="font-semibold text-action">1000+</span> projects delivered across international markets.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
