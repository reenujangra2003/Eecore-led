import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import { site, categories } from "@/data/site";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "All Products", href: "/products/" },
  { label: "About Us", href: "/about/" },
  { label: "Get a Quote", href: "/contact/" },
];

export default function Footer() {
  const linkClass =
    "inline-flex items-center gap-1 transition-colors hover:text-brand";

  return (
    <footer className="border-t border-line bg-mist/60 text-sm leading-7 text-slate-600">
      <div className="wrap pt-14 pb-8 sm:pt-16">
        {/* Top Highlight Bar */}
        <div className="mb-10 flex flex-col justify-between gap-4 rounded-2xl border border-line bg-white px-5 py-4 sm:flex-row sm:items-center lg:px-6">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="inline-flex items-center gap-1.5 font-bold text-emerald-700">
              <ShieldCheck className="h-4 w-4 text-brand" />
              <span>ISO 9001:2015 • 14001:2015 • 45001:2018 Certified</span>
            </span>
            <span className="text-slate-300">|</span>
            <span className="font-semibold text-slate-700">
              Make in India • Ananta Sales Corporation
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-bold">
            <Link href="/products/" className="text-slate-800 hover:text-brand">
              Browse Catalogue
            </Link>
            <Link href="/contact/" className="text-brand hover:underline">
              Request Quote →
            </Link>
          </div>
        </div>

        {/* Main 4-Column Light Grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.9fr_1.35fr_1fr]">
          {/* Brand Summary */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <img
                src="/img/logo.png"
                alt={site?.name || "Eecore LED"}
                className="w-40"
              />
            </Link>
            <p className="max-w-xs text-xs leading-relaxed text-slate-600 sm:text-sm">
              LED displays designed and manufactured in India since 2016. Operating under Ananta
              Sales Corporation with end-to-end consultation, custom build, installation, and AMC
              support.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {QUICK_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-full border border-line bg-white px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-brand/40 hover:text-brand"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="mb-3.5 text-xs font-bold uppercase tracking-wider text-slate-950">
              Products
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {(categories || []).map((c) => (
                <li key={c.id}>
                  <Link
                    className={linkClass}
                    href={`/products/?category=${c.id}`}
                  >
                    <span>{c.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Offices (Experience Centre & Corporate Office) */}
          <div>
            <h3 className="mb-3.5 text-xs font-bold uppercase tracking-wider text-slate-950">
              Delhi Offices
            </h3>
            <div className="space-y-4">
              {(site?.offices || []).map((office) => (
                <div
                  key={office.title}
                  className="rounded-xl border border-line bg-white p-3.5 text-xs leading-relaxed"
                >
                  <div className="mb-1 flex items-center gap-1.5 font-bold text-slate-900">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-brand" />
                    <span>{office.title}</span>
                  </div>
                  <p className="text-slate-600">{office.lines}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Direct Contact */}
          <div>
            <h3 className="mb-3.5 text-xs font-bold uppercase tracking-wider text-slate-950">
              Talk to us
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {(site?.phones || []).map((p) => (
                <li key={p}>
                  <a
                    className={linkClass}
                    href={`tel:${p.replace(/\s+/g, "")}`}
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-brand" />
                    <span className="font-semibold text-slate-800">{p}</span>
                  </a>
                </li>
              ))}

              {site?.email && (
                <li>
                  <a
                    className={linkClass}
                    href={`mailto:${site.email}`}
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-brand" />
                    <span>{site.email}</span>
                  </a>
                </li>
              )}

              {site?.whatsapp && (
                <li className="pt-1">
                  <a
                    href={`https://wa.me/${site.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 text-xs font-bold text-emerald-800 transition hover:border-brand hover:bg-emerald-50"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-brand" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Compliance Line */}
        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-line pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {site?.name || "Eecore LED"}. ISO 9001:2015, ISO
            14001:2015 and ISO 45001:2018 certified.
          </p>
          <p>Lighting up your brand story across India.</p>
        </div>
      </div>
    </footer>
  );
}