"use client";
import { useSearchParams } from "next/navigation";
import products from "@/data/products.json";
import { site } from "@/data/site";

// No backend: the enquiry opens in WhatsApp or the visitor's email app.
export default function QuoteForm() {
  const preset = useSearchParams().get("product");
  const initial = products.find((p) => p.slug === preset)?.name ?? "";

  function send(e) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const text = [`Name: ${d.get("name")}`, `Phone: ${d.get("phone")}`, `Product: ${d.get("product") || "Not sure yet"}`, `Requirement: ${d.get("message")}`].join("\n");
    if (e.nativeEvent.submitter?.value === "email") {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Quote request")}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    }
  }

  return (
    <form onSubmit={send} className="grid gap-5 rounded-3xl border border-line bg-white p-6 text-sm font-bold shadow-[0_32px_64px_-40px_rgba(18,90,31,0.35)] sm:p-9">
      <label className="grid gap-2">Name<input className="field" name="name" required autoComplete="name" /></label>
      <label className="grid gap-2">Phone<input className="field" name="phone" type="tel" required autoComplete="tel" /></label>
      <label className="grid gap-2">Product
        <select className="field" name="product" key={initial} defaultValue={initial}>
          <option value="">Not sure yet</option>
          {products.map((p) => <option key={p.slug}>{p.name}</option>)}
        </select>
      </label>
      <label className="grid gap-2">Size, location and viewing distance<textarea className="field" name="message" rows={5} required /></label>
      <div className="flex flex-wrap gap-3">
        <button className="btn-solid" value="whatsapp">Send on WhatsApp</button>
        <button className="btn-line" value="email">Send by email</button>
      </div>
    </form>
  );
}
