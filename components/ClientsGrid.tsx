import { clients } from "@/data/clients";
import { locations, routes } from "@/data/locations";
import { mapDots } from "@/data/map-dots";
import { ClientLogo } from "@/components/ClientLogo";
import { Container } from "@/components/Container";
import { Icon, type IconName } from "@/components/Icon";
import { GreenBar, SectionLabel } from "@/components/SectionLabel";

const highlights: Array<{ label: string; icon: IconName }> = [
  { label: "Architecture & Design", icon: "architecture" },
  { label: "Interior Design", icon: "interior" },
  { label: "Technical Drafting", icon: "drafting" },
  { label: "3D Visualization", icon: "visualization" },
];

const stats = [
  { value: "1000+", label: "Projects Delivered" },
  { value: "350+", label: "Global Clients" },
  { value: "30+", label: "Countries Served" },
];

function project(lon: number, lat: number) {
  return {
    x: ((lon + 180) / 360) * 1000,
    y: ((90 - lat) / 180) * 500,
  };
}

function arc(a: { x: number; y: number }, b: { x: number; y: number }) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const mag = Math.min(90, len * 0.16);
  const ox = (-dy / len) * mag;
  const oy = (dx / len) * mag;
  const c1 = { x: mx + ox, y: my + oy };
  const c2 = { x: mx - ox, y: my - oy };
  const c = c1.y < c2.y ? c1 : c2;
  return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} Q ${c.x.toFixed(1)} ${c.y.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
}

const mapPoints = Object.fromEntries(locations.map((loc) => [loc.id, project(loc.lon, loc.lat)]));

export function ClientsGrid() {
  return (
    <section className="bg-n-100 py-16 md:py-24 lg:py-28">
      <Container className="max-w-[1360px]">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionLabel label="Our Clients & Partners" />
            <h2 className="mt-4 font-display text-[clamp(34px,4vw,52px)] font-bold leading-[1.06] tracking-[-0.035em] text-charcoal">
              Trusted by Brands.
              <span className="mt-1 block">
                Driven <span className="text-signal">by</span>{" "}
                <span className="text-action">Design.</span>
              </span>
            </h2>
            <GreenBar />
            <p className="mt-6 text-[16px] leading-[1.65] text-n-700">
              We partner with global brands, developers and design studios, delivering architectural design, commercial interiors, technical documentation and high-end 3D visualization across the UK, USA, UAE, KSA and beyond.
            </p>
            <ul className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {highlights.map((item) => (
                <li key={item.label} className="flex flex-col items-start gap-2 rounded-[8px] border border-n-300 bg-white p-3">
                  <Icon name={item.icon} size={18} className="text-charcoal" />
                  <span className="font-display text-[11px] font-semibold leading-tight text-charcoal">
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
            <dl className="mt-7 grid grid-cols-3 gap-4 border-t border-n-300 pt-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-display text-[clamp(24px,2.5vw,34px)] font-bold tracking-[-0.03em] text-signal">
                    {stat.value}
                  </dt>
                  <dd className="mt-1 text-[13px] font-medium text-charcoal">{stat.label}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 overflow-hidden" aria-hidden>
              <svg viewBox="0 0 1000 470" className="h-auto w-full opacity-90">
                {mapDots.map((dot, index) => (
                  <circle key={index} cx={dot.x} cy={dot.y} r="1.6" fill="#1D1D1D" fillOpacity="0.24" />
                ))}
                {routes.map(([from, to]) => (
                  <path
                    key={`${from}-${to}`}
                    d={arc(mapPoints[from], mapPoints[to])}
                    fill="none"
                    stroke="#FFC857"
                    strokeWidth="1.5"
                    strokeOpacity="0.7"
                    strokeDasharray="4 4"
                  />
                ))}
                {locations.map((loc) => {
                  const pt = mapPoints[loc.id];
                  return (
                    <g key={loc.id} transform={`translate(${pt.x}, ${pt.y})`}>
                      <circle r="10" fill="#7ED957" fillOpacity="0.22" />
                      <path
                        d="M0 -14 C-4.5 -14 -8 -10.5 -8 -6 C-8 -1 0 5 0 5 C0 5 8 -1 8 -6 C8 -10.5 4.5 -14 0 -14 Z"
                        fill="#7ED957"
                      />
                      <circle cy="-6" r="2.6" fill="#FFFFFF" />
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
          <div className="rounded-2xl border border-n-300 bg-white p-3 shadow-[0_16px_48px_rgba(29,29,29,0.06)] sm:p-4 lg:col-span-7">
            <ul className="grid grid-cols-2 border-t border-l border-n-300/70 sm:grid-cols-3">
              {clients.map((client) => (
                <li
                  key={client.id}
                  aria-label={client.name}
                  className="group flex h-16 items-center justify-center border-r border-b border-n-300/70 px-2.5 sm:h-[72px] sm:px-3"
                >
                  <ClientLogo
                    id={client.id}
                    name={client.name}
                    logo={client.logo}
                    className="h-6 max-w-[112px] sm:h-7 sm:max-w-[126px]"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
