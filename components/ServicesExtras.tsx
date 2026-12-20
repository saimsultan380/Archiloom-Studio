import { Award, CalendarCheck, Coins, Maximize2 } from "lucide-react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { MapBackdrop } from "@/components/MapBackdrop";
import { SectionLabel } from "@/components/SectionLabel";

const reasons = [
  {
    title: "Cost-Effective Support",
    body: "Access a full design team for a fraction of the cost of a full-time hire.",
    icon: Coins,
    featured: true,
  },
  {
    title: "Scalable Resources",
    body: "Quickly scale up or down based on your project workload and deadlines.",
    icon: Maximize2,
  },
  {
    title: "Reliable & Flexible",
    body: "A trusted extension of your team that delivers consistently and keeps projects on track.",
    icon: CalendarCheck,
  },
  {
    title: "Industry Standards",
    body: "High-quality, accurate, and compliance-ready deliverables that meet your project needs.",
    icon: Award,
  },
] as const;

export function ServicesExtras() {
  return (
    <>
      <section className="relative overflow-hidden bg-charcoal py-16 text-white md:py-24">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-75" aria-hidden />
        <MapBackdrop place="right" />
        <Container className="relative">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-[clamp(32px,4.2vw,50px)] font-bold leading-[1.08] tracking-[-0.035em]">
              Why Clients <span className="text-signal">Choose Us?</span>
            </h2>
            <p className="mt-4 text-[16px] leading-[1.6] text-white/75">
              Get specialized architectural support that expands your capacity, keeps projects moving, and delivers high-quality output—without the cost of hiring in-house.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((item) => {
              const IconComp = item.icon;
              return (
                <article
                  key={item.title}
                  className={`rounded-xl border p-6 transition-colors duration-300 ${
                    "featured" in item && item.featured
                      ? "border-signal/60 bg-signal/10"
                      : "border-white/15 bg-white/[0.03] hover:border-signal/50"
                  }`}
                >
                  <IconComp className="h-8 w-8 text-signal" strokeWidth={1.75} aria-hidden />
                  <h3 className="mt-5 font-display text-[19px] font-semibold tracking-[-0.02em]">
                    {item.title}
                  </h3>
                  <span className="mt-3 block h-[2px] w-10 bg-action" aria-hidden />
                  <p className="mt-4 text-[14px] leading-[1.6] text-white/75">{item.body}</p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-n-100 py-16 md:py-20">
        <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <SectionLabel label="Next" />
            <h2 className="mt-4 font-display text-[clamp(32px,4vw,48px)] font-bold leading-[1.05] tracking-[-0.03em]">
              Tell us the <span className="title-accent">service</span> and the site.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.6] text-n-700">
              Start with a quote. We come back with a clear next step, not a generic pitch.
            </p>
          </div>
          <Button href="/contact/">Request a Quote</Button>
        </Container>
      </section>
    </>
  );
}
