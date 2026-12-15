import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import products from "@/data/products.json";

const FEATURED_SLUGS = [
  "cob-led-display",
  "l-shape-led-video-wall",
  "luxury-interior-display",
  "curve-led-display",
];

export default function ProductSection() {
  const featuredProducts = FEATURED_SLUGS.map((slug) =>
    products.find((p) => p.slug === slug)
  ).filter(Boolean);

  return (
    <section className="bg-white text-slate-900">
      <div className="wrap py-12 md:py-14 lg:py-16">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-line pb-6 md:mb-12 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand">
              <Star className="h-3.5 w-3.5" />
              <span>Signature Hardware</span>
            </div>
            <h2 className="h2 text-slate-950">Made to stand out</h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Architectural corners, curved installations, fine-pitch indoor COB panels, and texture
              screens designed to elevate high-visibility spaces.
            </p>
          </div>

          <Link
            href="/products/"
            className="border-b inline-flex shrink-0 items-center gap-2 self-start md:self-auto"
          >
            <span>Browse all products</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 4-Column Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product, idx) => (
            <ProductCard key={product.slug} product={product} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}