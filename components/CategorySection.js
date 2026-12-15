import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { categories } from "@/data/site";
import products from "@/data/products.json";
import gallery from "@/data/gallery.json";

const COVER_SLUGS = {
  "video-walls": "indoor-led-video-wall",
  standees: "glass-standee-t-type",
  specialty: "transparent-holographic-led",
  "mirror-table": "touchscreen-table-display",
};

const CATEGORY_HIGHLIGHTS = {
  "video-walls": {
    badge: "P1.25–P10 • Indoor & Outdoor",
    models: ["Outdoor & Indoor Walls", "COB & Curve", "90° L-Shape & Rental"],
  },
  standees: {
    badge: "32\"–65\" • Touch & Non-Touch",
    models: ["Poster & A/T/K-Type", "Trolley & Portable", "Charging Kiosks"],
  },
  specialty: {
    badge: "1–3 mm Film & Retail Strips",
    models: ["Transparent Holographic", "COB Texture Screen", "Shelf LED Display"],
  },
  "mirror-table": {
    badge: "10.1\"–32\" & Interactive Tables",
    models: ["Wall & Standee Mirrors", "Touch Screen Table", "Tabletop & A4 Frame"],
  },
};

export default function CategorySection() {
  return (
    <section className="bg-white text-slate-900">
      <div className="wrap py-12 md:py-14 lg:py-16">
        {/* Section Header */}
        <div className="mb-10 border-b border-line pb-6 md:mb-12 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand">
              <Layers className="h-3.5 w-3.5" />
              <span>Display Portfolio</span>
            </div>
            <h2 className="h2 text-slate-950">A screen for every surface</h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Purpose-built LED walls, standees, kiosks, and smart surfaces engineered for retail
              floors, corporate lobbies, outdoor facades, and hospitality spaces.
            </p>
          </div>

          
        </div>

        {/* 4-Column Light Category Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, index) => {
            const meta = CATEGORY_HIGHLIGHTS[c.id] || {
              badge: "Custom Configurations",
              models: [],
            };
            const countInCat = Array.isArray(products)
              ? products.filter((p) => p.category === c.id).length
              : 0;
            const imgSrc = gallery?.[COVER_SLUGS[c.id]]?.[0]?.src;

            return (
              <Link
                key={c.id}
                href={`/products/?category=${c.id}`}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-mist/50 p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:bg-white hover:shadow-[0_14px_34px_rgba(15,23,42,0.06)]"
              >
                <div>
                  {/* Image Frame */}
                  <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-line/80 bg-white">
                    {imgSrc && (
                      <img
                        src={imgSrc}
                        alt={c.name}
                        loading="lazy"
                        className={`size-full transition-transform duration-500 group-hover:scale-105 ${
                          c.id === "standees" ? "object-contain p-4" : "object-cover"
                        }`}
                      />
                    )}
                    <span className="absolute left-2.5 top-2.5 rounded-full border border-line/90 bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-slate-700 backdrop-blur-xs">
                      0{index + 1}
                    </span>
                    {countInCat > 0 && (
                      <span className="absolute right-2.5 top-2.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-brand shadow-2xs">
                        {countInCat} {countInCat === 1 ? "model" : "models"}
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="px-1 pt-4 pb-2">
                    <div className="mb-1.5 text-[11px] font-semibold text-emerald-700">
                      {meta.badge}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-brand">
                      {c.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{c.text}</p>

                    {meta.models.length > 0 && (
                      <ul className="mt-3 space-y-1 border-t border-line/80 pt-3 text-xs text-slate-500">
                        {meta.models.map((item) => (
                          <li key={item} className="flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-brand/70" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                {/* Bottom Action Row */}
                <div className="mt-3 flex items-center justify-between border-t border-line/80 px-1 pt-3 text-xs font-bold text-slate-800 group-hover:text-brand">
                  <span>Explore {c.name}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}