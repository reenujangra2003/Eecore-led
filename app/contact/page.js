import { Suspense } from "react";
import QuoteForm from "@/components/QuoteForm";
import { site } from "@/data/site";

export const metadata = { title: "Get a quote" };

export default function Contact() {
  const item = "border-t border-line py-6";
  return (
    <section className="bg-mist py-14 sm:py-20">
      <div className="wrap grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <h1 className="h1">Get a quote</h1>
          <p className="lede mt-5">Visit our experience centre in Paharganj, call us, or send us your requirement.</p>
          <ul className="mt-10">
            <li className={item}>
              <h3 className="font-semibold">Phone</h3>
              {site.phones.map((p) => <p key={p} className="mt-1"><a className="hover:text-brand" href={`tel:${p.replace(/\s/g, "")}`}>{p}</a></p>)}
            </li>
            <li className={item}>
              <h3 className="font-semibold">Email</h3>
              <a className="mt-1 block hover:text-brand" href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            {site.offices.map((o) => (
              <li key={o.title} className={item}>
                <h3 className="font-semibold">{o.title}</h3>
                <p className="mt-1 text-muted">{o.lines}</p>
                <a className="mt-2 inline-block text-sm font-bold text-brand underline-offset-4 hover:underline" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.lines)}`}>Open in Google Maps</a>
              </li>
            ))}
          </ul>
        </div>
        <Suspense><QuoteForm /></Suspense>
      </div>
    </section>
  );
}
