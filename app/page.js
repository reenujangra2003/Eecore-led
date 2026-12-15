import Link from "next/link";
import CTA from "@/components/CTA";
import PitchExplorer from "@/components/PitchExplorer";
import ProductCard from "@/components/ProductCard";
import products from "@/data/products.json";
import gallery from "@/data/gallery.json";
import clients from "@/data/clients.json";
import { site, categories, industries, process as steps } from "@/data/site";

const cover = { "video-walls": "indoor-led-video-wall", standees: "glass-standee-t-type", specialty: "transparent-holographic-led", "mirror-table": "touchscreen-table-display" };
const featured = ["cob-led-display", "l-shape-led-video-wall", "luxury-interior-display", "curve-led-display"];
const facts = [["Since 2016", "Headquartered in Delhi"], ["Make in India", "Manufactured locally"], ["ISO certified", "9001, 14001 and 45001"], ["End to end", "Consultation to after-sales"]];

export default function Home() {
  return (
    <>
      <section className="bg-[linear-gradient(to_bottom,#fff,var(--color-mist))]">
        <div className="wrap pb-12 pt-14 sm:pt-20 lg:pb-16 lg:pt-24">
          <div className="grid items-end gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
            <h1 className="h1">{site.tagline}</h1>
            <div>
              <p className="lede">LED video walls, digital standees and specialty screens, designed and manufactured in India and installed with end-to-end support.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/products/" className="btn-solid">View products</Link>
                <Link href="/contact/" className="btn-line">Get a quote</Link>
              </div>
            </div>
          </div>
          <img src="/img/hero.webp" alt="LED billboards lit up over a city at dusk" className="mt-12 aspect-[4/3] w-full rounded-3xl object-cover sm:aspect-[16/9] lg:mt-16 lg:aspect-[21/9]" />
          <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
            {facts.map(([t, d]) => (
              <li key={t} className="border-l-2 border-lime pl-4">
                <b className="block font-display text-lg font-semibold">{t}</b>
                <span className="text-sm text-muted">{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section wrap">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="h2">A screen for every surface</h2>
          <Link href="/products/" className="btn-line">All {products.length} products</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <Link key={c.id} href={`/products/?category=${c.id}`} className="group flex flex-col rounded-2xl bg-mist p-3">
              <div className="aspect-[4/5] overflow-hidden rounded-xl bg-white">
                <img src={gallery[cover[c.id]][0].src} alt="" loading="lazy" className={`size-full transition-transform duration-500 group-hover:scale-105 ${c.id === "standees" ? "object-contain p-4" : "object-cover"}`} />
              </div>
              <div className="p-3">
                <h3 className="text-lg font-semibold group-hover:text-brand">{c.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{c.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section bg-mist">
        <div className="wrap"><PitchExplorer /></div>
      </section>

      <section className="section wrap">
        <h2 className="h2 mb-12">Made to stand out</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((s) => <ProductCard key={s} product={products.find((p) => p.slug === s)} />)}
        </div>
      </section>

      <section className="section border-y border-line">
        <div className="wrap">
          <h2 className="h2 mb-12 max-w-3xl">One team from first call to service visit</h2>
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map(([t, d], i) => (
              <li key={t} className="border-t-2 border-brand pt-6">
                <span className="font-display text-3xl font-semibold text-brand">{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section wrap">
        <h2 className="h2 mb-12">Trusted by brands and institutions</h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {clients.map((c) => (
            <li key={c.name} className="grid h-32 place-items-center rounded-2xl border border-line p-4">
              <img src={c.src} alt={c.name} loading="lazy" className="max-h-20 w-auto max-w-full object-contain" />
            </li>
          ))}
        </ul>
      </section>

      <section className="section bg-mist">
        <div className="wrap">
          <h2 className="h2 mb-10">Where our screens work</h2>
          <ul className="grid gap-x-14 md:grid-cols-2">
            {industries.map(([t, d]) => (
              <li key={t} className="border-t border-line py-6">
                <h3 className="text-lg font-semibold">{t}</h3>
                <p className="mt-1 text-sm text-muted">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTA />
    </>
  );
}
