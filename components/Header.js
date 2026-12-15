"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  ShieldCheck,
  Monitor,
  Smartphone,
  Sparkles,
  Layers,
  FileDown,
  ArrowRight,
  Menu,
  X,
  Building2,
} from "lucide-react";

const PRODUCT_CATEGORIES = [
  {
    title: "Video Walls & Architectural",
    desc: "Outdoor/Indoor walls, COB, Curve & 90° L-Shape",
    href: "/products/#video-walls",
    icon: Monitor,
    items: [
      "Outdoor & Indoor LED Video Walls",
      "COB & Luxury Texture Displays",
      "Curve & 90° L-Shape Video Walls",
      "LED Rental Cabinets (Event Grade)",
    ],
  },
  {
    title: "Standees & Interactive Kiosks",
    desc: "A-Type, T-Type, K-Type, Trolley & Charging Kiosks",
    href: "/products/#standees",
    icon: Smartphone,
    items: [
      "Indoor & Outdoor Poster Standees",
      "T-Type, A-Type & K-Type Standees",
      "Digital Charging & Touch Kiosks",
      "Double-Sided Trolley & Portable Standees",
    ],
  },
  {
    title: "Mirror, Tabletop & Smart Retail",
    desc: "Holographic films, shelf LEDs & mirror displays",
    href: "/products/#specialty",
    icon: Sparkles,
    items: [
      "Transparent Holographic LED Films",
      "Digital Mirror Standees & Wall Mirrors",
      "Indoor Shelf LED & Touch Tables",
      "A4 Tabletop & 10.1\" Digital Frames",
    ],
  },
];

const INDUSTRIES = [
  { name: "Government & Defence", note: "NTPC, MHA, Indian Army & Air Force" },
  { name: "Retail & Shopping Malls", note: "In-store branding & shelf displays" },
  { name: "Corporate & IT Parks", note: "Lobbies, boardrooms & experience zones" },
  { name: "Hospitality, Salons & Gyms", note: "Mirror standees & luxury interiors" },
  { name: "Events, Expos & Healthcare", note: "Rental cabinets & hospital kiosks" },
];

export default function Header() {
  const path = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileSection, setMobileSection] = useState("products");

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [path]);

  const isActive = (href) =>
    href === "/" ? path === "/" : path.startsWith(href.replace(/\/$/, ""));

  return (
    <header
      className="sticky top-0 z-40 w-full border-b border-line bg-white/95 backdrop-blur-md"
      onMouseLeave={() => setActiveDropdown(null)}
    >
      {/* Top Informative Trust & Contact Bar */}
      <div className="hidden border-b border-line/70 bg-slate-950 text-xs text-slate-200 lg:block">
        <div className="wrap flex h-9 items-center justify-between">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              ISO 9001:2015 • 14001:2015 • 45001:2018 Certified
            </span>
            <span className="text-slate-600">|</span>
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-brand" />
              Experience Centres: Paharganj &amp; Peeragarhi, Delhi
            </span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href="tel:+919911066648"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-brand" />
              +91 99110 66648
            </a>
            <a
              href="mailto:info@eecoreled.in"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-brand" />
              info@eecoreled.in
            </a>
            
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="wrap flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <img
            src="/img/logo.png"
            alt="Eecore LED — Lighting up your Brand Story"
            className="w-32 sm:w-36"
          />
          <span className="hidden border-l border-line pl-3 text-[13px] font-medium leading-tight text-slate-500 xl:block">
            Lighting up your
            <br />
            <strong className="text-slate-800">Brand Story</strong>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-800 md:flex">
          <Link
            href="/"
            aria-current={isActive("/") ? "page" : undefined}
            className="transition hover:text-brand aria-[current=page]:text-brand"
          >
            Home
          </Link>
          <Link
            href="/about/"
            aria-current={isActive("/about") ? "page" : undefined}
            className="transition hover:text-brand aria-[current=page]:text-brand"
          >
            About Us
          </Link>

          {/* Products Mega-Menu Trigger */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("products")}
          >
            <Link
              href="/products/"
              aria-current={isActive("/products") ? "page" : undefined}
              className="inline-flex items-center gap-1 py-2 transition hover:text-brand aria-[current=page]:text-brand"
            >
              Products
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  activeDropdown === "products" ? "rotate-180 text-brand" : ""
                }`}
              />
            </Link>
          </div>

          {/* Industries Dropdown Trigger */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("industries")}
          >
            <button
              type="button"
              onClick={() =>
                setActiveDropdown(activeDropdown === "industries" ? null : "industries")
              }
              className="inline-flex items-center gap-1 py-2 transition hover:text-brand"
            >
              Industries
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  activeDropdown === "industries" ? "rotate-180 text-brand" : ""
                }`}
              />
            </button>
          </div>

          
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          {/* <a
            href="/docs/eecore-product-catalogue-2025.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line px-4 text-xs font-bold text-slate-700 transition hover:border-brand hover:text-brand"
          >
            <FileDown className="h-4 w-4 text-brand" />
            2025 Catalogue
          </a> */}
          <Link href="/contact/" className="btn-solid min-h-10 px-5 text-sm">
            Contact Us
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-bold text-slate-800 md:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* Desktop Mega-Menu: Products */}
      {activeDropdown === "products" && (
        <div
          className="hidden border-t border-line bg-white shadow-xl md:block"
          onMouseEnter={() => setActiveDropdown("products")}
        >
          <div className="wrap py-7">
            <div className="grid grid-cols-3 gap-6">
              {PRODUCT_CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                return (
                  <div
                    key={cat.title}
                    className="rounded-xl border border-line/80 bg-slate-50/60 p-5 transition hover:border-brand/40 hover:bg-white"
                  >
                    <div className="mb-3 flex items-start gap-3">
                      <div className="rounded-lg bg-brand/10 p-2 text-brand">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <Link
                          href={cat.href}
                          className="text-sm font-bold text-slate-900 hover:text-brand"
                        >
                          {cat.title}
                        </Link>
                        <p className="text-xs text-slate-500">{cat.desc}</p>
                      </div>
                    </div>

                    <ul className="space-y-1.5 border-t border-line/70 pt-3 text-xs text-slate-700">
                      {cat.items.map((item) => (
                        <li key={item}>
                          <Link
                            href={cat.href}
                            className="flex items-center justify-between py-0.5 transition hover:text-brand"
                          >
                            <span>{item}</span>
                            <ArrowRight className="h-3 w-3 opacity-50" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-between rounded-xl bg-slate-900 px-5 py-3 text-xs text-white">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-brand" />
                <span>
                  End-to-End Solutions: Consultation, Custom Sizing (P1.25–P10), Installation &amp; AMC Support
                </span>
              </div>
              <Link
                href="/products/"
                className="inline-flex items-center gap-1 font-bold text-white hover:underline"
              >
                Explore All 24+ Models <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Dropdown: Industries */}
      {activeDropdown === "industries" && (
        <div
          className="hidden border-t border-line bg-white shadow-xl md:block"
          onMouseEnter={() => setActiveDropdown("industries")}
        >
          <div className="wrap py-6">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Trusted Across 8+ Sectors in India
              </p>
              <Link
                href="/about/#clients"
                className="text-xs font-semibold text-brand hover:underline"
              >
                View Government &amp; Enterprise Clients →
              </Link>
            </div>
            <div className="grid grid-cols-5 gap-4">
              {INDUSTRIES.map((ind) => (
                <Link
                  key={ind.name}
                  href="/about/#industries"
                  className="rounded-xl border border-line/80 p-3.5 transition hover:border-brand/50 hover:bg-slate-50"
                >
                  <Building2 className="mb-2 h-4 w-4 text-brand" />
                  <div className="text-xs font-bold text-slate-900">{ind.name}</div>
                  <div className="mt-1 text-[11px] leading-snug text-slate-500">
                    {ind.note}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-line bg-white px-5 py-6 shadow-xl md:hidden">
          <div className="space-y-4 text-sm font-semibold text-slate-800">
            <Link
              href="/"
              aria-current={isActive("/") ? "page" : undefined}
              className="block py-1 aria-[current=page]:text-brand"
            >
              Home
            </Link>

            <div className="border-y border-line/80 py-3">
              <button
                type="button"
                onClick={() =>
                  setMobileSection(mobileSection === "products" ? null : "products")
                }
                className="flex w-full items-center justify-between py-1 text-left font-bold"
              >
                <span>Products (24+ Display Solutions)</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileSection === "products" ? "rotate-180 text-brand" : ""
                  }`}
                />
              </button>
              {mobileSection === "products" && (
                <div className="mt-3 space-y-3 pl-2">
                  {PRODUCT_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.title}
                      href={cat.href}
                      className="block rounded-lg bg-slate-50 p-3"
                    >
                      <div className="text-xs font-bold text-slate-900">{cat.title}</div>
                      <div className="mt-0.5 text-[11px] font-normal text-slate-500">
                        {cat.desc}
                      </div>
                    </Link>
                  ))}
                  <Link
                    href="/products/"
                    className="inline-block text-xs font-bold text-brand"
                  >
                    View Complete Product Catalogue →
                  </Link>
                </div>
              )}
            </div>

            <div className="border-b border-line/80 pb-3">
              <button
                type="button"
                onClick={() =>
                  setMobileSection(mobileSection === "industries" ? null : "industries")
                }
                className="flex w-full items-center justify-between py-1 text-left font-bold"
              >
                <span>Industries &amp; Clients</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileSection === "industries" ? "rotate-180 text-brand" : ""
                  }`}
                />
              </button>
              {mobileSection === "industries" && (
                <ul className="mt-2.5 space-y-2 pl-2 text-xs font-normal text-slate-600">
                  {INDUSTRIES.map((ind) => (
                    <li key={ind.name}>
                      <strong className="text-slate-800">{ind.name}:</strong> {ind.note}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <Link
              href="/about/"
              aria-current={isActive("/about") ? "page" : undefined}
              className="block py-1 aria-[current=page]:text-brand"
            >
              About Us &amp; Certifications
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <a
              href="/docs/eecore-product-catalogue-2025.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-line px-4 text-xs font-bold text-slate-800"
            >
              <FileDown className="h-4 w-4 text-brand" />
              Catalogue PDF
            </a>
            <Link href="/contact/" className="btn-solid min-h-11 text-center text-xs">
              Get a Quote
            </Link>
          </div>

          <div className="mt-6 rounded-xl bg-slate-950 p-4 text-xs text-slate-300 space-y-2">
            <div className="font-semibold text-emerald-400">
              ISO 9001 • 14001 • 45001 Certified | Make in India
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              <a href="tel:+919911066648" className="text-white underline">
                +91 99110 66648
              </a>
              <a href="tel:+919873736018" className="text-white underline">
                +91 98737 36018
              </a>
            </div>
            <div className="text-[11px] text-slate-400">
              Experience Centres: Paharganj &amp; Peeragarhi, Delhi
            </div>
          </div>
        </div>
      )}
    </header>
  );
}