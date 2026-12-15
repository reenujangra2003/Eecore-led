"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Phone,
  ShieldCheck,
  Sparkles,
  Monitor,
  Smartphone,
  Layers,
  CheckCircle2,
  MapPin,
  FileDown,
} from "lucide-react";
import { site, categories } from "@/data/site";
import gallery from "@/data/gallery.json";

const CATEGORY_META = {
  "video-walls": {
    icon: Monitor,
    coverSlug: "indoor-led-video-wall",
    specs: "P1.25–P10 • Up to 6,500 nits • IP65/IP30",
    sample: "Outdoor, Indoor, Rental, Curved, 90° L-Shape & COB",
  },
  standees: {
    icon: Smartphone,
    coverSlug: "glass-standee-t-type",
    specs: "32\"–65\" • Touch & Non-Touch • Android / Windows",
    sample: "Poster, A/T/K-Type, Glass, Trolley & Charging Kiosks",
  },
  specialty: {
    icon: Sparkles,
    coverSlug: "transparent-holographic-led",
    specs: "1–3 mm Film • >70–90% Transparency • Custom Finishes",
    sample: "Transparent Holographic Film, COB Texture & Shelf LEDs",
  },
  "mirror-table": {
    icon: Layers,
    coverSlug: "touchscreen-table-display",
    specs: "10.1\"–32\" & Touch Tables • Wi-Fi, USB, HDMI & LAN",
    sample: "Wall & Standee Mirrors, Interactive Tables & A4 Counters",
  },
};

export default function HeroSection() {
  const [selectedId, setSelectedId] = useState(categories[0]?.id || "video-walls");

  const activeCategory =
    categories.find((c) => c.id === selectedId) || categories[0];
  const activeMeta = CATEGORY_META[activeCategory.id] || CATEGORY_META["video-walls"];
  const ActiveIcon = activeMeta.icon;
  const previewImg = gallery?.[activeMeta.coverSlug]?.[0]?.src;

  return (
    <section className="relative overflow-hidden border-b border-line bg-white text-slate-900">
      {/* Subtle Light Architectural Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(16,185,129,0.07),transparent_45%),radial-gradient(circle_at_10%_85%,rgba(241,245,249,0.95),transparent_50%)]"
      />

      <div className="wrap relative py-12 md:py-14 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Column: Bright Editorial Pitch & Trust Signals */}
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-line bg-mist px-3.5 py-1.5 text-xs font-semibold text-slate-700">
              <ShieldCheck className="h-4 w-4 text-brand" />
              <span>ISO 9001 • 14001 • 45001 Certified</span>
              <span className="text-slate-300">|</span>
              <span className="text-emerald-700">Make in India Since 2016</span>
            </div>

            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-brand">
                {site.name} — {site.tagline}
              </p>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-750 sm:text-4xl lg:text-5xl lg:leading-[1.12]">
                High-Impact LED Video Walls, Kiosks &amp; Smart Displays Built for Indian Spaces
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                From bright outdoor billboards and ultra-fine indoor COB walls to interactive kiosks,
                transparent holographic displays, and mirror signage — engineered, installed, and
                supported end-to-end across India[cite: 13].
              </p>
            </div>

            {/* Key Value Checklist */}
            <ul className="grid grid-cols-1 gap-2.5 text-xs text-slate-700 sm:grid-cols-2 sm:text-sm">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand" />
                <span>Custom sizes &amp; pixel pitches (P1.25–P10)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand" />
                <span>4K/FHD ready with Wi-Fi, HDMI, LAN &amp; USB</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand" />
                <span>Trusted by Govt., Defence, Malls &amp; Enterprises</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand" />
                <span>Turnkey setup + AMC &amp; on-site service support</span>
              </li>
            </ul>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link href="/contact/" className="btn-solid min-h-12 px-6 text-sm font-bold">
                Get a Custom Quote
                <ArrowRight className="ml-1.5 inline h-4 w-4" />
              </Link>
              <Link href="/products/" className="btn-line min-h-12 px-6 text-sm font-semibold">
                Explore All Products
              </Link>
              {/* <a
                href="/docs/eecore-product-catalogue-2025.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-1.5 px-3 text-xs font-bold text-slate-700 transition hover:text-brand sm:text-sm"
              >
                <FileDown className="h-4 w-4 text-brand" />
                2025 Catalogue
              </a> */}
            </div>

            {/* Clean Light Key Facts Strip */}
            <div className="grid grid-cols-3 gap-4 border-t border-line pt-6">
              <div>
                <div className="text-xl font-extrabold text-slate-950 sm:text-2xl">2016</div>
                <div className="text-[11px] text-slate-500 sm:text-xs">Serving India Since</div>
              </div>
              <div>
                <div className="text-xl font-extrabold text-slate-950 sm:text-2xl">24+</div>
                <div className="text-[11px] text-slate-500 sm:text-xs">Display &amp; Kiosk Models</div>
              </div>
              <div>
                <div className="text-xl font-extrabold text-slate-950 sm:text-2xl">5-Step</div>
                <div className="text-[11px] text-slate-500 sm:text-xs">Consultation to AMC</div>
              </div>
            </div>
          </div>

          {/* Right Column: Pure White Interactive Solution Showcase Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-line bg-white p-5 shadow-[0_20px_50px_rgba(15,23,42,0.06)] sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Interactive Product Finder
                </span>
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                  Live Demo in Delhi
                </span>
              </div>

              {/* Category Tabs */}
              <div className="mb-4 grid grid-cols-2 gap-2">
                {categories.map((cat) => {
                  const isSelected = cat.id === activeCategory.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedId(cat.id)}
                      className={`rounded-xl border px-3 py-2.5 text-left text-xs font-bold transition ${
                        isSelected
                          ? "border-brand bg-brand/10 text-brand"
                          : "border-line bg-mist/60 text-slate-700 hover:border-slate-300 hover:bg-white"
                      }`}
                    >
                      {cat.name}
                    </button>
                  );
                })}
              </div>

              {/* Product Preview Window */}
              <div className="overflow-hidden rounded-2xl border border-line bg-mist/50">
                {previewImg && (
                  <div className="aspect-[16/9] w-full overflow-hidden border-b border-line bg-white">
                    <img
                      src={previewImg}
                      alt={activeCategory.name}
                      className={`size-full transition-all duration-300 ${
                        activeCategory.id === "standees"
                          ? "object-contain p-3"
                          : "object-cover"
                      }`}
                    />
                  </div>
                )}

                <div className="space-y-3 p-4">
                  <div className="flex items-start gap-3">
                    <div className="rounded-xl border border-line bg-white p-2 text-brand">
                      <ActiveIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-slate-900">
                        {activeCategory.name}
                      </h2>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                        {activeCategory.text}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1 border-t border-line pt-3 text-xs">
                    <div className="text-slate-600">
                      <strong className="text-slate-900">Models:</strong> {activeMeta.sample}
                    </div>
                    <div className="font-semibold text-brand">{activeMeta.specs}</div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <Link
                      href={`/products/?category=${activeCategory.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-brand hover:underline"
                    >
                      Explore {activeCategory.name}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    {site.phones?.[0] && (
                      <a
                        href={`tel:${site.phones[0].replace(/\s+/g, "")}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-950"
                      >
                        <Phone className="h-3.5 w-3.5 text-brand" />
                        {site.phones[0]}
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Experience Centre Address Hint */}
              <div className="mt-4 flex items-center gap-2 text-[11px] text-slate-500">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-brand" />
                <span>Paharganj Experience Centre &amp; Peeragarhi Corporate Office, Delhi[cite: 8]</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}