import Link from "next/link";
import {
  MessageSquare,
  Ruler,
  Factory,
  Wrench,
  Headphones,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { process as steps, site } from "@/data/site";

const STEP_ICONS = [MessageSquare, Ruler, Factory, Wrench, Headphones];

export default function ProcessSection() {
  const stepList = Array.isArray(steps) ? steps : [];

  return (
    <section className="bg-mist/60 text-slate-900">
      <div className="wrap py-12 md:py-14 lg:py-16">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-line pb-6 md:mb-12 md:flex-row md:items-end">
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>End-to-End Execution</span>
            </div>
            <h2 className="h2 text-slate-950">One team from first call to service visit</h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              No fragmented vendors or finger-pointing—Eecore LED handles site assessment, custom
              sizing, local manufacturing, installation, and ongoing AMC support under one roof.
            </p>
          </div>

          <Link
            href="/contact/"
            className="btn-line inline-flex shrink-0 items-center gap-2 self-start md:self-auto"
          >
            <span>Start a project</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 5-Step Process Grid */}
        <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {stepList.map(([title, desc], index) => {
            const Icon = STEP_ICONS[index] || ShieldCheck;
            const isLast = index === stepList.length - 1;

            return (
              <li
                key={title}
                className="group relative flex flex-col justify-between rounded-2xl border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-[0_18px_40px_-24px_rgba(15,23,42,0.14)]"
              >
                <div>
                  {/* Step Number & Icon Row */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand/10 font-display text-base font-extrabold text-brand">
                      0{index + 1}
                    </span>
                    <div className="rounded-xl border border-line bg-mist/70 p-2 text-slate-600 transition-colors group-hover:border-brand/30 group-hover:bg-brand/5 group-hover:text-brand">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  {/* Step Title & Copy */}
                  <h3 className="mt-5 text-lg font-bold text-slate-950 transition-colors group-hover:text-brand">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
                </div>

                {/* Bottom Progress Accent */}
                <div className="mt-5 flex items-center justify-between border-t border-line/80 pt-3 text-[11px] font-semibold text-slate-400">
                  <span>Stage {index + 1} of {stepList.length}</span>
                  <span className={isLast ? "text-emerald-700 font-bold" : "text-brand"}>
                    {isLast ? "Ongoing Care" : "Next Step →"}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>

        {/* Bottom Credibility Strip */}
        <div className="mt-8 flex flex-col justify-between gap-3 rounded-2xl border border-line bg-white px-5 py-4 text-xs text-slate-600 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-bold text-slate-900">{site?.name || "Eecore LED"}</span>
            <span className="text-slate-300">|</span>
            <span>Make in India • ISO 9001:2015, 14001:2015 &amp; 45001:2018 Certified</span>
          </div>
          <Link
            href="/about/"
            className="inline-flex items-center gap-1 font-bold text-brand hover:underline"
          >
            <span>About our company &amp; certifications</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}