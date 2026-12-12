import { Navigation } from "lucide-react";
import { corridors, orchardMapPoint } from "@/content/contact";
import { site } from "@/content/site";

/** Stylised (not geographic) route map from the orchard to nearby cities. */
function CorridorMap() {
  const o = orchardMapPoint;
  return (
    <svg viewBox="0 0 100 100" className="h-auto w-full" role="img" aria-labelledby="map-title">
      <title id="map-title">{`Illustrative map: ${site.name} with routes to ${corridors.map((c) => c.place).join(", ")}`}</title>
      <defs>
        <pattern id="map-grid" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M10 0H0V10" fill="none" stroke="#174b2b" strokeOpacity="0.06" strokeWidth="0.4" />
        </pattern>
        <radialGradient id="map-glow" cx="0.42" cy="0.68" r="0.5">
          <stop offset="0" stopColor="#f4c542" stopOpacity="0.35" />
          <stop offset="1" stopColor="#f4c542" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="100" height="100" fill="#f6f9ef" />
      <rect width="100" height="100" fill="url(#map-grid)" />
      <path d="M0 30 C 20 26, 30 40, 52 36 S 86 22, 100 28" fill="none" stroke="#bcd7e6" strokeWidth="2.2" opacity="0.7" />
      <path d="M12 0 C 18 30, 10 60, 24 100 L0 100 L0 0Z" fill="#e6efd6" />
      <rect width="100" height="100" fill="url(#map-glow)" />
      {corridors.map((c) => (
        <g key={c.place}>
          <path
            d={`M${o.x} ${o.y} Q ${(o.x + c.x) / 2 + 6} ${(o.y + c.y) / 2 - 6} ${c.x} ${c.y}`}
            fill="none"
            stroke="#174b2b"
            strokeWidth="0.8"
            strokeDasharray="2 1.6"
            strokeLinecap="round"
            opacity="0.55"
          />
          <circle cx={c.x} cy={c.y} r="2.2" fill="#fff" stroke="#174b2b" strokeWidth="0.9" />
          <text
            x={c.x > 80 ? c.x - 3.5 : c.x + 3.5}
            y={c.y + 1.2}
            textAnchor={c.x > 80 ? "end" : "start"}
            fontSize="3.6"
            fontWeight="700"
            fill="#174b2b"
            fontFamily="var(--font-jakarta), sans-serif"
          >
            {c.place}
          </text>
        </g>
      ))}
      <circle cx={o.x} cy={o.y} r="6" fill="#f4c542" opacity="0.35">
        <animate attributeName="r" values="4;8;4" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx={o.x} cy={o.y} r="3.3" fill="#f4c542" stroke="#174b2b" strokeWidth="1.1" />
      <text x={o.x + 5} y={o.y + 6.5} fontSize="3.4" fontWeight="700" fill="#5b8431" fontFamily="var(--font-jakarta), sans-serif">
        Sunrise Mango Estates
      </text>
    </svg>
  );
}

export function LocationPanel() {
  return (
    <aside aria-labelledby="location-heading" className="card-surface flex flex-col p-6 sm:p-9">
      <p className="eyebrow">Chittoor Mango Belt · Andhra Pradesh</p>
      <h2 id="location-heading" className="mt-2.5 text-[clamp(1.6rem,2.6vw,2.1rem)]">
        Orchard Location &amp; Connectivity
      </h2>
      <p className="mt-3 text-[0.95rem] text-ink-2">
        Located in {site.location.village}, {site.location.district} District, {site.location.state} — right in the
        celebrated South Indian mango corridor.
      </p>
      <div className="mt-6 overflow-hidden rounded-[var(--radius-md)] border border-line">
        <CorridorMap />
      </div>
      <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
        {corridors.map((c) => (
          <li key={c.place} className="flex items-center gap-3 rounded-[var(--radius-sm)] bg-cream-light px-4 py-3">
            <Navigation aria-hidden="true" className="size-4 shrink-0 text-leaf" />
            <span>
              <strong className="block text-[0.92rem] text-forest">{c.place}</strong>
              <span className="text-[0.8rem] text-ink-muted">
                {c.distance} · {c.time}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-[0.82rem] text-ink-muted">
        Demo location for {site.name}, {site.location.short}. Please call ahead before orchard visits during the{" "}
        {site.harvestSeason} harvest.
      </p>
    </aside>
  );
}
