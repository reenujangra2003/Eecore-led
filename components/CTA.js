import Link from "next/link";
import { ArrowRight, MessageCircle, Phone, MapPin, CheckCircle2 } from "lucide-react";
import { site } from "@/data/site";

export default function CTA() {
  const primaryPhone = site?.phones?.[0];
  const waHref = site?.whatsapp ? `https://wa.me/${site.whatsapp}` : "/contact/";

  return (
    <section className="bg-white text-slate-900">
      <div className="wrap py-12 md:py-14 lg:py-16">
        <div className="relative overflow-hidden rounded-3xl border border-emerald-200/80 bg-[linear-gradient(120deg,#eaf4e6_0%,#f5f9e8_55%,#ffffff_100%)] p-7 shadow-[0_20px_50px_-28px_rgba(15,23,42,0.16)] sm:p-10 lg:p-14">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy & Quick Checklist (7 Cols) */}
            <div className="space-y-4 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/70 bg-white/85 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-800 backdrop-blur-xs">
                <span className="h-2 w-2 rounded-full bg-brand" />
                <span>Free Consultation &amp; Sizing</span>
              </div>

              <h2 className="h2 text-slate-950">Tell us about your space</h2>

              <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Share your wall or floor dimensions, indoor or outdoor location, and viewing
                distance. We will recommend the right pixel pitch, display type, and end-to-end
                setup plan.
              </p>

              <ul className="grid grid-cols-1 gap-2 pt-1 text-xs font-medium text-slate-700 sm:grid-cols-2 sm:text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand" />
                  <span>Custom sizes &amp; pixel pitch guidance</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand" />
                  <span>Installation &amp; AMC support options</span>
                </li>
              </ul>
            </div>

            {/* Right Action Box (5 Cols) */}
            <div className="space-y-4 rounded-2xl border border-line/90 bg-white/95 p-5 shadow-sm backdrop-blur-xs sm:p-6 lg:col-span-6">
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Link
                  href="/contact/"
                  className="btn-solid inline-flex min-h-12 flex-1 items-center justify-center gap-2 px-5 text-sm font-bold"
                >
                  <span>Get a quote</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-line inline-flex min-h-12 flex-1 items-center justify-center gap-2 bg-white px-5 text-sm font-semibold"
                >
                  <MessageCircle className="h-4 w-4 text-brand" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              <div className="space-y-2 border-t border-line pt-4 text-xs text-slate-600">
                {primaryPhone && (
                  <a
                    href={`tel:${primaryPhone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-2 font-semibold text-slate-800 transition hover:text-brand"
                  >
                    <Phone className="h-3.5 w-3.5 text-brand" />
                    <span>Direct Call: {primaryPhone}</span>
                  </a>
                )}
                <div className="flex items-start gap-2 text-[11px] text-slate-500">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
                  <span>Experience Centre in Paharganj &amp; Corporate Office in Peeragarhi, Delhi</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}