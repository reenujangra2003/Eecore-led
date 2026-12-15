"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  SlidersHorizontal,
  ArrowRight,
  Sun,
  Building2,
  Eye,
  Maximize2,
  Shield,
  Zap,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import products from "@/data/products.json";

function options(slug) {
  const specs = products.find((p) => p.slug === slug)?.specs || [];
  const row = (name) => specs.find((r) => r[0] === name) || [];
  return (specs[0]?.slice(1) || []).map((label, i) => ({
    label: label.split(" ")[0],
    mm: parseFloat(row("Pixel Pitch")[i + 1]) || 2,
    density: (row("Pixel Density")[i + 1] || "").replace("px/m2", "px/m²"),
    distance: row("Viewing Distance")[i + 1] || "—",
    brightness: row("Brightness")[i + 1] || "—",
    refresh: row("Refresh Rate")[i + 1] || "≥1920–3840 Hz",
    ip:
      (row("Waterproof Rating")[i + 1] || row("Waterproof")[i + 1] || "IP30")
        .split(" ")[0],
  }));
}

const USE_CASES = {
  "P1.5": {
    tag: "Ultra-Fine Pitch",
    idealFor: "Executive boardrooms, control rooms, broadcast studios & luxury boutiques",
    scalePercent: 18,
  },
  "P1.86": {
    tag: "High Definition",
    idealFor: "Corporate lobbies, auditoriums, jewellery showrooms & experience centres",
    scalePercent: 24,
  },
  P2: {
    tag: "Most Popular Indoor",
    idealFor: "Shopping malls, flagship retail stores, banks & hotel banquets",
    scalePercent: 30,
  },
  "P2.5": {
    tag: "Balanced Indoor",
    idealFor: "Large retail atriums, exhibition halls, colleges & conference venues",
    scalePercent: 38,
  },
  P3: {
    tag: "Large Indoor Halls",
    idealFor: "Indoor stadiums, convention centres, theatres & double-height lobbies",
    scalePercent: 45,
  },
  "P3.07": {
    tag: "Fine Outdoor",
    idealFor: "High-street storefront facades, malls & close-range outdoor plazas",
    scalePercent: 52,
  },
  P4: {
    tag: "Commercial Outdoor",
    idealFor: "Commercial complexes, petrol pumps, showrooms & metro entrances",
    scalePercent: 62,
  },
  P5: {
    tag: "Versatile Outdoor",
    idealFor: "Building exteriors, public squares, campuses & event stages",
    scalePercent: 72,
  },
  P6: {
    tag: "High-Impact Facade",
    idealFor: "Roadside digital hoardings, flyover junctions & stadium perimeters",
    scalePercent: 84,
  },
  P10: {
    tag: "Long-Range Billboard",
    idealFor: "Highways, skyscrapers, railway stations & large outdoor arenas",
    scalePercent: 100,
  },
};

const sets = {
  Indoor: {
    slug: "indoor-led-video-wall",
    badge: "Die-Cast Aluminum • IP30 Indoor",
    hint: "Designed for controlled indoor lighting with sharp close-range clarity (800–1,200 nits).",
    list: options("indoor-led-video-wall"),
  },
  Outdoor: {
    slug: "outdoor-led-video-wall",
    badge: "Weatherproof IP65 Front • All-Weather",
    hint: "Built to stay vibrant in direct Indian sunlight, dust, and monsoon rain (5,000–6,500 nits).",
    list: options("outdoor-led-video-wall"),
  },
};

export default function PitchExplorer() {
  const [env, setEnv] = useState("Indoor");
  const [i, setI] = useState(2);
  const [viewMode, setViewMode] = useState("closeup"); // "closeup" | "optimal"
  const canvas = useRef(null);

  const currentSet = sets[env];
  const safeIndex = Math.min(i, Math.max(0, currentSet.list.length - 1));
  const o = currentSet.list[safeIndex];
  const useCase = USE_CASES[o?.label] || {
    tag: "Custom Spec",
    idealFor: "Custom commercial & architectural LED installations",
    scalePercent: 50,
  };

  useEffect(() => {
    const el = canvas.current;
    if (!el || !o) return;
    const img = new Image();
    let dead = false;

    const draw = () => {
      if (dead || !img.complete || !img.naturalWidth) return;
      const W = (el.width = 960);
      const H = (el.height = 600);

      // In "optimal" viewing distance mode, pixels blend finer; in "closeup" mode, pitch gap is magnified
      const multiplier = viewMode === "closeup" ? 3.1 : 1.35;
      const cell = Math.max(3.5, o.mm * multiplier);
      const cols = Math.ceil(W / cell);
      const rows = Math.ceil(H / cell);

      const small = document.createElement("canvas");
      small.width = cols;
      small.height = rows;
      const s = small.getContext("2d", { willReadFrequently: true });
      const k = Math.max(cols / img.width, rows / img.height);
      s.drawImage(
        img,
        (cols - img.width * k) / 2,
        (rows - img.height * k) / 2,
        img.width * k,
        img.height * k
      );

      const px = s.getImageData(0, 0, cols, rows).data;
      const c = el.getContext("2d");

      // Deep matte LED mask background
      c.fillStyle = "#070a08";
      c.fillRect(0, 0, W, H);

      const radius = viewMode === "closeup" ? cell * 0.41 : cell * 0.46;

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const n = (y * cols + x) * 4;
          c.fillStyle = `rgb(${px[n]},${px[n + 1]},${px[n + 2]})`;
          c.beginPath();
          c.arc(x * cell + cell / 2, y * cell + cell / 2, radius, 0, Math.PI * 2);
          c.fill();
        }
      }

      // Subtle LED cabinet seam lines (3x2 module grid) for hardware authenticity
      c.strokeStyle = "rgba(255, 255, 255, 0.06)";
      c.lineWidth = 1;
      for (let gx = 1; gx < 3; gx++) {
        c.beginPath();
        c.moveTo((W / 3) * gx, 0);
        c.lineTo((W / 3) * gx, H);
        c.stroke();
      }
      c.beginPath();
      c.moveTo(0, H / 2);
      c.lineTo(W, H / 2);
      c.stroke();
    };

    img.onload = draw;
    img.src = "/img/cube.webp";
    draw();

    return () => {
      dead = true;
    };
  }, [o?.mm, viewMode]);

  if (!o) return null;

  return (
    <section className="bg-mist/70 text-slate-900">
      <div className="wrap py-12 md:py-14 lg:py-16">
        {/* Centered Top Header */}
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand shadow-2xs">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Interactive Pixel Pitch Guide</span>
          </div>
          <h2 className="h2 mt-3 text-slate-950">Which pixel pitch do you need?</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Pixel pitch (<strong className="text-slate-900">P1.5 to P10</strong>) is the distance in
            millimetres between LED centres. Compare indoor and outdoor pitches below to match your
            audience&apos;s viewing distance and ambient lighting.
          </p>
        </div>

        {/* Unified Configurator Workbench Card */}
        <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-[0_24px_60px_-15px_rgba(15,23,42,0.08)]">
          {/* Top Bar inside Card: Environment Tabs + Active Summary */}
          <div className="flex flex-col justify-between gap-4 border-b border-line bg-slate-50/80 px-6 py-4 sm:flex-row sm:items-center lg:px-8">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Environment">
              {Object.keys(sets).map((k) => {
                const active = k === env;
                const EnvIcon = k === "Outdoor" ? Sun : Building2;
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => {
                      setEnv(k);
                      setI(k === "Indoor" ? 2 : 1);
                    }}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition ${
                      active
                        ? "bg-brand text-white shadow-sm"
                        : "border border-line bg-white text-slate-700 hover:border-slate-300"
                    }`}
                    aria-pressed={active}
                  >
                    <EnvIcon className="h-3.5 w-3.5" />
                    {k} Series
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
              <Shield className="h-4 w-4 text-brand" />
              <span>{currentSet.badge}</span>
            </div>
          </div>

          {/* Main Split Grid */}
          <div className="grid lg:grid-cols-12">
            {/* Left Controls & Spec Matrix (6 Cols) */}
            <div className="flex flex-col justify-between border-b border-line p-6 lg:col-span-6 lg:border-r lg:border-b-0 lg:p-8">
              <div className="space-y-6">
                {/* Step 1: Pitch Selector */}
                <div>
                  <div className="mb-2.5 flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Select Pixel Pitch ({env})
                    </span>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                      {useCase.tag}
                    </span>
                  </div>

                  <div className="grid grid-cols-5 gap-2" role="group" aria-label="Pixel pitch">
                    {currentSet.list.map((p, n) => {
                      const selected = n === safeIndex;
                      return (
                        <button
                          key={p.label}
                          type="button"
                          onClick={() => setI(n)}
                          aria-pressed={selected}
                          className={`flex flex-col items-center justify-center rounded-xl border py-2.5 text-center transition ${
                            selected
                              ? "border-brand bg-brand/10 text-brand ring-1 ring-brand/30"
                              : "border-line bg-mist/50 text-slate-700 hover:border-slate-300 hover:bg-white"
                          }`}
                        >
                          <span className="text-xs font-extrabold sm:text-sm">{p.label}</span>
                          <span className="mt-0.5 text-[10px] text-slate-500">{p.mm}mm</span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-2.5 text-xs text-slate-500">{currentSet.hint}</p>
                </div>

                {/* Recommended Application Callout */}
                <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-4">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <div>
                      <div className="text-xs font-bold text-slate-900">
                        Recommended Applications for {o.label}
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                        {useCase.idealFor}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Visual Viewing Distance Scale Bar */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700">Optimal Viewing Range</span>
                    <span className="font-bold text-brand">{o.distance}</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-mist p-0.5 border border-line">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-brand transition-all duration-300"
                      style={{ width: `${useCase.scalePercent}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] font-medium text-slate-400">
                    <span>1.5 m (Close-up)</span>
                    <span>25 m (Mid-range)</span>
                    <span>100 m (Long-range)</span>
                  </div>
                </div>

                {/* 4-Card Technical Spec Grid */}
                <dl
                  aria-live="polite"
                  className="grid grid-cols-2 gap-3 pt-1"
                >
                  <div className="rounded-xl border border-line bg-mist/40 p-3.5">
                    <dt className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                      <Maximize2 className="h-3.5 w-3.5 text-brand" />
                      Pixel Pitch &amp; Density
                    </dt>
                    <dd className="mt-1 text-sm font-extrabold text-slate-950 sm:text-base">
                      {o.mm} mm <span className="text-xs font-semibold text-slate-500">({o.density})</span>
                    </dd>
                  </div>

                  <div className="rounded-xl border border-line bg-mist/40 p-3.5">
                    <dt className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                      <Sun className="h-3.5 w-3.5 text-brand" />
                      Peak Brightness
                    </dt>
                    <dd className="mt-1 text-sm font-extrabold text-slate-950 sm:text-base">
                      {o.brightness}
                    </dd>
                  </div>

                  <div className="rounded-xl border border-line bg-mist/40 p-3.5">
                    <dt className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                      <Zap className="h-3.5 w-3.5 text-brand" />
                      Refresh Rate
                    </dt>
                    <dd className="mt-1 text-sm font-extrabold text-slate-950 sm:text-base">
                      {o.refresh}
                    </dd>
                  </div>

                  <div className="rounded-xl border border-line bg-mist/40 p-3.5">
                    <dt className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                      <Sparkles className="h-3.5 w-3.5 text-brand" />
                      Protection &amp; Lifespan
                    </dt>
                    <dd className="mt-1 text-sm font-extrabold text-slate-950 sm:text-base">
                      {o.ip} <span className="text-xs font-semibold text-slate-500">• ≥100k hrs</span>
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Action Footer */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                <Link
                  href={`/products/${currentSet.slug}/`}
                  className="btn-solid inline-flex min-h-11 items-center gap-2 px-5 text-xs font-bold sm:text-sm"
                >
                  <span>Full {env} Datasheet</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact/"
                  className="text-xs font-bold text-slate-700 hover:text-brand hover:underline"
                >
                  Request Custom Size Quote →
                </Link>
              </div>
            </div>

            {/* Right Interactive LED Matrix Preview (6 Cols) */}
            <div className="flex flex-col justify-between bg-slate-50/70 p-6 lg:col-span-6 lg:p-8">
              <div>
                <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900">
                    <Eye className="h-4 w-4 text-brand" />
                    <span>LED Matrix Preview — {o.label}</span>
                  </div>

                  {/* Interactive Perspective Toggle */}
                  <div className="inline-flex rounded-full border border-line bg-white p-0.5 text-[11px] font-bold">
                    <button
                      type="button"
                      onClick={() => setViewMode("closeup")}
                      className={`rounded-full px-3 py-1 transition ${
                        viewMode === "closeup"
                          ? "bg-slate-900 text-white"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      Close-Up Diode View
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("optimal")}
                      className={`rounded-full px-3 py-1 transition ${
                        viewMode === "optimal"
                          ? "bg-slate-900 text-white"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      At {o.distance}
                    </button>
                  </div>
                </div>

                {/* Cabinet Frame */}
                <div className="overflow-hidden rounded-2xl border-4 border-slate-900 bg-black shadow-lg">
                  <canvas
                    ref={canvas}
                    className="block aspect-[16/10] w-full"
                    role="img"
                    aria-label={`LED diode matrix simulation for ${o.label}`}
                  />
                </div>

                {/* Live Telemetry Bar under Screen */}
                <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl border border-line bg-white px-3.5 py-2.5 text-center text-[11px]">
                  <div>
                    <span className="block text-slate-400">Cabinet Grid</span>
                    <strong className="text-slate-800">3 × 2 Modules</strong>
                  </div>
                  <div className="border-x border-line">
                    <span className="block text-slate-400">Viewing Angle</span>
                    <strong className="text-slate-800">H: 140° / V: 120°</strong>
                  </div>
                  <div>
                    <span className="block text-slate-400">LED Type</span>
                    <strong className="text-slate-800">SMD 3-in-1</strong>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                <strong className="text-slate-700">How to compare:</strong> Toggle between{" "}
                <em>Close-Up Diode View</em> and <em>At {o.distance}</em> to see how individual SMD
                pixels blend into a seamless picture at the recommended viewing distance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}