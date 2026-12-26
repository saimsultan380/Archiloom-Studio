import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { services, type ServiceId } from "@/data/services";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Icon } from "@/components/Icon";
import { PageBreadcrumbs } from "@/components/PageBreadcrumbs";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams(): Array<{ slug: ServiceId }> {
  return services.map((service) => ({ slug: service.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.id === slug);
  if (!service) return {};
  return pageMetadata({
    title: `${service.title} — Archiloom Studio`,
    description: service.detail.description,
    path: `/services/${service.id}/`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((item) => item.id === slug);
  if (!service) notFound();

  const { detail } = service;

  return (
    <main id="main" className="pt-[72px]">
      <PageBreadcrumbs
        items={[
          { name: "Services", path: "/services/" },
          { name: service.title, path: `/services/${service.id}/` },
        ]}
      />

      {/* Dark Hero */}
      <section className="relative overflow-hidden bg-charcoal py-16 text-white md:py-24">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-75" aria-hidden />
        <Container className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="flex items-center gap-3 font-display text-[12px] font-semibold tracking-[0.16em] text-white/80 uppercase">
              <span className="h-[2px] w-7 bg-signal" aria-hidden />
              {detail.eyebrow}
            </p>
            <h1 className="mt-4 font-display text-[clamp(34px,4.4vw,56px)] font-bold leading-[1.06] tracking-[-0.035em]">
              {detail.headline}{" "}
              <span className="text-signal">{detail.headlineAccent}</span>
            </h1>
            <p className="mt-5 max-w-xl text-[17px] leading-[1.6] text-white/80">
              {detail.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={`/contact/?service=${service.id}#quote-form`}>
                Discuss Your Project
              </Button>
              <Button href="/projects/" variant="secondary" tone="dark">
                Explore Our Work
              </Button>
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-white/15 pt-7 max-w-md">
              <div>
                <dt className="font-display text-[26px] font-bold text-white">1000+</dt>
                <dd className="text-[12px] text-white/65">Projects</dd>
              </div>
              <div>
                <dt className="font-display text-[26px] font-bold text-white">30+</dt>
                <dd className="text-[12px] text-white/65">Countries</dd>
              </div>
              <div>
                <dt className="font-display text-[26px] font-bold text-white">4</dt>
                <dd className="text-[12px] text-white/65">Continents</dd>
              </div>
            </dl>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/15 shadow-2xl">
              <Image
                src={detail.heroImage}
                alt={service.imageAlt}
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 48vw, 100vw"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Offerings Grid */}
      <section className="bg-white py-16 text-charcoal md:py-20">
        <Container>
          <p className="flex items-center gap-3 font-display text-[12px] font-semibold tracking-[0.16em] text-n-700 uppercase">
            <span className="h-[2px] w-7 bg-signal" aria-hidden />
            Capabilities
          </p>
          <h2 className="mt-3 font-display text-[clamp(28px,3.2vw,40px)] font-bold tracking-[-0.03em]">
            {detail.offeringsTitle}
          </h2>
          {detail.offeringsSubtitle ? (
            <p className="mt-3 max-w-2xl text-[16px] text-n-700">{detail.offeringsSubtitle}</p>
          ) : null}
          <div
            className={`mt-10 grid gap-6 border-t border-n-300 pt-8 sm:grid-cols-2 ${
              detail.offerings.length === 6 ? "lg:grid-cols-3" : "lg:grid-cols-5"
            }`}
          >
            {detail.offerings.map((item) => (
              <div key={item.title} className="flex flex-col items-start rounded-lg border border-n-300/70 bg-n-100/50 p-5">
                <Icon name={item.icon} size={28} className="text-signal" />
                <h3 className="mt-4 font-display text-[16px] font-semibold leading-snug text-charcoal">
                  {item.title}
                </h3>
                {item.body ? <p className="mt-2 text-[14px] text-n-700">{item.body}</p> : null}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Dark Process Bar */}
      <section className="relative overflow-hidden bg-charcoal py-14 text-white md:py-20">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden />
        <Container className="relative">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="flex items-center gap-3 font-display text-[12px] font-semibold tracking-[0.16em] text-white/75 uppercase">
                <span className="h-[2px] w-7 bg-signal" aria-hidden />
                Our Process
              </p>
              <h2 className="mt-3 font-display text-[clamp(26px,3vw,36px)] font-bold leading-[1.15] tracking-[-0.03em]">
                {detail.processTitle}
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
              {detail.processSteps.map((step) => (
                <div key={step.step} className="border-t border-white/15 pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-signal font-display text-[13px] font-bold text-signal">
                    {step.step}
                  </span>
                  <h3 className="mt-4 font-display text-[15px] font-semibold text-white">{step.title}</h3>
                  {step.body ? <p className="mt-1.5 text-[13px] leading-snug text-white/70">{step.body}</p> : null}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Why Choose Archiloom Studio */}
      <section className="bg-white py-16 text-charcoal md:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="block h-[2px] w-7 bg-signal" aria-hidden />
              <h2 className="mt-4 font-display text-[clamp(26px,3vw,34px)] font-bold leading-[1.15] tracking-[-0.03em]">
                Why Choose Archiloom Studio?
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
              {detail.reasons.map((reason) => (
                <div key={reason.title} className="border-l border-n-300 pl-5">
                  <Icon name={reason.icon} size={26} className="text-signal" />
                  <h3 className="mt-3 font-display text-[15px] font-semibold leading-snug text-charcoal">
                    {reason.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
