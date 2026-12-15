import Link from "next/link";
import { Award, ArrowRight } from "lucide-react";
import clients from "@/data/clients.json";

export default function ClientsSection() {
  const clientList = Array.isArray(clients) ? clients : [];

  return (
    <section id="clients" className="bg-white text-slate-900">
      <div className="wrap py-12 md:py-14 lg:py-16">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-line pb-6 md:mb-12 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand">
              <Award className="h-3.5 w-3.5" />
              <span>Clientele &amp; Deployments</span>
            </div>
            <h2 className="h2 text-slate-950">Trusted by brands and institutions</h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Delivered display and signage solutions for public sector undertakings, defence
              establishments, retail leaders, real estate developments, and consumer brands across
              India.
            </p>
          </div>

          <Link
            href="/contact/"
            className="border-b inline-flex shrink-0 items-center gap-2 self-start md:self-auto"
          >
            <span>Discuss your deployment</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Clean Logo Grid */}
        <ul className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {clientList.map((c) => (
            <li
              key={c.name}
              title={c.name}
              className="group relative flex h-32 flex-col items-center justify-center rounded-2xl border border-line bg-mist/40 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:bg-white hover:shadow-[0_14px_32px_-20px_rgba(15,23,42,0.14)]"
            >
              <img
                src={c.src}
                alt={c.name}
                loading="lazy"
                className="max-h-16 w-auto max-w-full object-contain  transition-all duration-300 group-hover:scale-105"
              />
              <span className="mt-2 line-clamp-1 text-center text-[11px] font-semibold text-slate-500 transition-colors group-hover:text-slate-900">
                {c.name}
              </span>
            </li>
          ))}
        </ul>

        {/* Bottom Credibility Strip */}
        <div className="mt-8 flex flex-col justify-between gap-3 rounded-2xl border border-line bg-mist/60 px-5 py-4 text-xs text-slate-600 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-bold text-slate-900">Institutional &amp; Brand Ready</span>
            <span className="text-slate-300">|</span>
            <span>Government, Defence, Retail Chains, Hospitality &amp; Commercial Spaces</span>
          </div>
          <Link
            href="/about/#industries"
            className="inline-flex items-center gap-1 font-bold text-brand hover:underline"
          >
            <span>Explore sectors we serve</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}