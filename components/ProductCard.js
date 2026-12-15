import Link from "next/link";
import { ArrowUpRight, Layers, Sparkles } from "lucide-react";
import gallery from "@/data/gallery.json";

export default function ProductCard({ product, index = 0 }) {
  if (!product) return null;

  const images = gallery?.[product.slug] || [];
  const img = images[0];
  const isPortrait = img?.w && img?.h ? img.h / img.w > 1.2 : false;
  const specCount = Array.isArray(product.specs) ? Math.max(0, product.specs.length - 1) : 0;

  return (
    <Link
      href={`/products/${product.slug}/`}
      className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-mist/45 p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:bg-white hover:shadow-[0_20px_44px_-22px_rgba(15,23,42,0.14)]"
    >
      <div>
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line/80 bg-white">
          {img?.src && (
            <img
              src={img.src}
              alt={product.name}
              loading="lazy"
              className={`size-full transition-transform duration-500 group-hover:scale-105 ${
                isPortrait ? "object-contain p-3" : "object-cover"
              }`}
            />
          )}

          {/* Top Badges */}
          <span className="absolute left-2.5 top-2.5 rounded-full border border-line bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-slate-700 backdrop-blur-xs">
            0{index + 1}
          </span>

          {images.length > 1 && (
            <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-line bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
              <Layers className="h-3 w-3 text-brand" />
              {images.length} views
            </span>
          )}
        </div>

        {/* Card Copy */}
        <div className="px-1.5 pt-4 pb-2">
         

          <h3 className="text-lg font-bold leading-snug text-slate-700 transition-colors group-hover:text-brand">
            {product.name}
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
            {product.intro}
          </p>
        </div>
      </div>

      {/* Bottom Meta & Action */}
      <div className="mt-4 flex items-center justify-between border-t border-line/80 px-1.5 pt-3 text-xs">
        <span className="font-semibold text-slate-500">
          {specCount > 0 ? `${specCount} spec rows` : "Custom sizing available"}
        </span>
        <span className="inline-flex items-center gap-1 font-bold text-slate-900 transition-colors group-hover:text-brand">
          <span>View specs</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}