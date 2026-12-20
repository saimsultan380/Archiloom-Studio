import { marqueeClients } from "@/data/clients";
import { ClientLogo } from "@/components/ClientLogo";
import { Container } from "@/components/Container";
import { SteppedBlocks } from "@/components/SteppedBlocks";

export function ProofStrip() {
  const marks = [...marqueeClients, ...marqueeClients];

  return (
    <section className="bg-white py-16 md:py-20" aria-label="Studio reach">
      <Container>
        <SteppedBlocks on="light" animate size={13} />
        <p className="mx-auto mt-8 max-w-4xl text-center font-display text-[clamp(30px,3.8vw,48px)] font-bold leading-[1.2] tracking-[-0.03em] text-charcoal">
          More than <span className="text-signal">1,000</span> projects across{" "}
          <span className="title-accent">4 continents</span>.
        </p>
      </Container>
      <div className="marquee mt-12 overflow-hidden border-y border-n-300">
        <div className="marquee-track flex w-max items-center py-8">
          <ul className="flex items-center">
            {marks.slice(0, marqueeClients.length).map((client) => (
              <li key={client.id} aria-label={client.name} className="group">
                <ClientLogo
                  id={client.id}
                  name={client.name}
                  logo={client.logo}
                  mono
                  className="mx-16 md:mx-24"
                />
              </li>
            ))}
          </ul>
          <ul className="flex items-center" aria-hidden>
            {marks.slice(marqueeClients.length).map((client) => (
              <li key={`${client.id}-copy`} className="group">
                <ClientLogo
                  id={client.id}
                  name={client.name}
                  logo={client.logo}
                  mono
                  className="mx-16 md:mx-24"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
