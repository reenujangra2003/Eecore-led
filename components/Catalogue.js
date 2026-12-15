"use client";
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import products from "@/data/products.json";
import { categories } from "@/data/site";
import { useSearchParams, useRouter } from "next/navigation";

export default function Catalogue() {
  const router = useRouter();
  const param = useSearchParams().get("category");
  const [active, setActive] = useState("all");
  useEffect(() => setActive(categories.some((c) => c.id === param) ? param : "all"), [param]);
  const list = active === "all" ? products : products.filter((p) => p.category === active);
  const pick = (id) => router.replace(id === "all" ? "/products/" : `/products/?category=${id}`, { scroll: false });

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {[{ id: "all", name: "All products" }, ...categories].map((c) => (
          <button key={c.id} className="chip" aria-pressed={active === c.id} onClick={() => pick(c.id)}>{c.name}</button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{list.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
    </>
  );
}
