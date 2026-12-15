import Link from "next/link";
import { notFound } from "next/navigation";
import CTA from "@/components/CTA";
import Gallery from "@/components/Gallery";
import ProductCard from "@/components/ProductCard";
import products from "@/data/products.json";
import gallery from "@/data/gallery.json";
import { categories, site } from "@/data/site";

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  return { title: p?.name, description: p?.intro.slice(0, 160) };
}

export default async function Product({ params }) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  const cat = categories.find((c) => c.id === p.category);
  const related = products.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 4);
  const msg = encodeURIComponent(`Hello Eecore LED, I would like a quote for: ${p.name}`);

  return (
    <>
      <div className="wrap pt-8">
        <p className="mb-8 text-sm text-muted">
          <Link href="/products/" className="hover:text-brand">Products</Link> / <Link href={`/products/?category=${cat.id}`} className="hover:text-brand">{cat.name}</Link>
        </p>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Gallery key={p.slug} images={gallery[p.slug]} name={p.name} />
          <div>
            <h1 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">{p.name}</h1>
            <p className="lede mt-6">{p.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/contact/?product=${p.slug}`} className="btn-solid">Get a quote</Link>
              <a href={`https://wa.me/${site.whatsapp}?text=${msg}`} className="btn-line">Ask on WhatsApp</a>
            </div>
          </div>
        </div>

        {(p.features.length > 0 || p.applications.length > 0) && (
          <div className="mt-20 grid gap-12 md:grid-cols-2 lg:gap-16">
            {[["Features", p.features], ["Where to use it", p.applications]].map(([title, list]) => list.length > 0 && (
              <div key={title}>
                <h2 className="mb-5 text-2xl font-semibold">{title}</h2>
                <ul className="ticks">{list.map((f) => <li key={f}>{f}</li>)}</ul>
              </div>
            ))}
          </div>
        )}

        {p.specs && (
          <div className="mt-20">
            <h2 className="mb-5 text-2xl font-semibold">Technical specifications</h2>
            <div className="overflow-x-auto rounded-2xl border border-line" tabIndex={0} role="region" aria-label="Specifications">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-mist">
                  <tr>{p.specs[0].map((c, i) => <th key={i} scope="col" className="min-w-32 px-5 py-4 font-bold">{c}</th>)}</tr>
                </thead>
                <tbody>
                  {p.specs.slice(1).map((r, n) => (
                    <tr key={n} className="border-t border-line align-top">
                      <th scope="row" className="min-w-32 px-5 py-3.5 font-bold">{r[0]}</th>
                      {r.slice(1).map((c, i) => <td key={i} className="min-w-32 px-5 py-3.5 text-muted">{c}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="mt-20">
          <h2 className="mb-6 text-2xl font-semibold">More in {cat.name.toLowerCase()}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{related.map((r) => <ProductCard key={r.slug} product={r} />)}</div>
        </div>
      </div>
      <CTA />
    </>
  );
}
