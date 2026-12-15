import Link from "next/link";
import {
  Building2,
  ShoppingBag,
  GraduationCap,
  HeartPulse,
  Landmark,
  Wallet,
  Utensils,
  Sparkles,
  ArrowRight,
  Layers,
} from "lucide-react";
import { industries } from "@/data/site";

const INDUSTRY_ICONS = [
  Building2,
  ShoppingBag,
  GraduationCap,
  HeartPulse,
  Landmark,
  Wallet,
  Utensils,
  Sparkles,
];

const INDUSTRY_LINKS = [
  "/products/?category=video-walls",
  "/products/?category=specialty",
  "/products/?category=standees",
  "/products/?category=standees",
  "/products/?category=video-walls",
  "/products/?category=standees",
  "/products/?category=mirror-table",
  "/products/?category=video-walls",
];

export default function IndustriesSection() {
  const list = Array.isArray(industries) ? industries : [];

  return (
    <section id="industries" className="bg-mist/70 text-slate-900">
      <div className="wrap py-12 md:py-14 lg:py-16">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-line pb-6 md:mb-12 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand">
              <Layers className="h-3.5 w-3.5" />
              <span>Sector Applications</span>
            </div>
            <h2 className="h2 text-slate-950">Where our screens work</h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Tailored LED walls, kiosks, standees, and interactive displays engineered for diverse
              commercial, institutional, and public environments across India.
            </p>
          </div>

          <Link
            href="/contact/"
            className="btn-line inline-flex shrink-0 items-center gap-2 self-start md:self-auto"
          >
            <span>Get sector guidance</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 2-Column Clean Light Cards */}
        <ul className="grid gap-4 md:grid-cols-3 lg:gap-5">
          {list.map(([title, desc], index) => {
            const Icon = INDUSTRY_ICONS[index] || Building2;
            const href = INDUSTRY_LINKS[index] || "/products/";

            return (
              <li
                key={title}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-[0_16px_36px_-22px_rgba(15,23,42,0.14)] sm:p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="rounded-xl border border-line bg-mist/80 p-2.5 text-brand transition-colors group-hover:border-brand/30 group-hover:bg-brand/10">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Sector 0{index + 1}
                      </div>
                      <h3 className="mt-0.5 text-lg font-bold text-slate-950 transition-colors group-hover:text-brand">
                        {title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{desc}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-end border-t border-line/70 pt-3">
                  <Link
                    href={href}
                    className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 transition-colors group-hover:text-brand"
                  >
                    <span>See matching displays</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}