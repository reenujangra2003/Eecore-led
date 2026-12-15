import Link from "next/link";
import { site, categories } from "@/data/site";

export default function Footer() {
  const link = "hover:text-brand";
  return (
    <footer className="border-t border-line bg-white pb-8 pt-16 text-sm leading-7 text-muted">
      <div className="wrap">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.3fr_1fr]">
          <div>
            <img src="/img/logo.png" alt="Eecore LED" className="mb-4 w-40" />
            <p className="max-w-xs">LED displays designed and manufactured in India since 2016. Operating under Ananta Sales Corporation.</p>
          </div>
          <div>
            <h3 className="mb-3 text-base font-semibold text-ink">Products</h3>
            <ul>{categories.map((c) => <li key={c.id}><Link className={link} href={`/products/?category=${c.id}`}>{c.name}</Link></li>)}</ul>
          </div>
          <div>
            <h3 className="mb-3 text-base font-semibold text-ink">Experience centre</h3>
            <p>{site.offices[0].lines}</p>
          </div>
          <div>
            <h3 className="mb-3 text-base font-semibold text-ink">Talk to us</h3>
            <ul>
              {site.phones.map((p) => <li key={p}><a className={link} href={`tel:${p.replace(/\s/g, "")}`}>{p}</a></li>)}
              <li><a className={link} href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a className={link} href={`https://wa.me/${site.whatsapp}`}>WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <p className="mt-12 border-t border-line pt-6 text-xs">© {new Date().getFullYear()} Eecore LED. ISO 9001:2015, ISO 14001:2015 and ISO 45001:2018 certified.</p>
      </div>
    </footer>
  );
}
