import Link from "next/link";
import { site } from "@/data/site";

export default function CTA() {
  return (
    <section className="wrap py-16 sm:py-24">
      <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-[linear-gradient(120deg,#eaf4e6,#f6f9e3)] p-8 sm:p-12 lg:flex-row lg:items-center lg:p-16">
        <div>
          <h2 className="h2">Tell us about your space</h2>
          <p className="lede mt-4">Share the size, location and viewing distance. We will suggest the right screen.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact/" className="btn-solid">Get a quote</Link>
          <a href={`https://wa.me/${site.whatsapp}`} className="btn-line">Chat on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
