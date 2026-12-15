import Link from "next/link";
import gallery from "@/data/gallery.json";

export default function ProductCard({ product }) {
  const img = gallery[product.slug][0];
  return (
    <Link href={`/products/${product.slug}/`} className="group flex flex-col rounded-2xl border border-line bg-white p-3 transition-shadow hover:shadow-[0_24px_48px_-24px_rgba(18,90,31,0.3)]">
      <div className="aspect-[4/3] overflow-hidden rounded-xl p-3">
        <img src={img.src} alt={product.name} loading="lazy" className="size-full object-contain transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="px-2 pb-3 pt-4">
        <h3 className="text-lg font-semibold leading-snug group-hover:text-brand">{product.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{product.intro}</p>
      </div>
    </Link>
  );
}
