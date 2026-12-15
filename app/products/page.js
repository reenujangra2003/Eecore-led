import { Suspense } from "react";
import Catalogue from "@/components/Catalogue";
import CTA from "@/components/CTA";

export const metadata = { title: "Products" };

export default function Products() {
  return (
    <>
      <section className="bg-mist py-14 sm:py-20">
        <div className="wrap">
          <h1 className="h1">Products</h1>
          <p className="lede mt-5">Video walls, standees, kiosks, mirrors and counter screens, with sizes and pitches made to order.</p>
        </div>
      </section>
      <section className="wrap pt-12 sm:pt-16"><Suspense><Catalogue /></Suspense></section>
      <CTA />
    </>
  );
}
