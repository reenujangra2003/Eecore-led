"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [["/", "Home"], ["/products/", "Products"], ["/about/", "About"]];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/90 backdrop-blur-md">
      <div className="wrap flex h-20 items-center justify-between">
        <Link href="/"><img src="/img/logo.png" alt="Eecore LED home" className="w-32 sm:w-36" /></Link>
        <button className="rounded-full border border-line px-5 py-2 text-sm font-bold md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-20 flex-col gap-5 border-b border-line bg-white px-5 py-6 text-sm font-semibold md:static md:flex md:flex-row md:items-center md:gap-10 md:border-0 md:p-0`}>
          {links.map(([href, label]) => {
            const active = href === "/" ? path === "/" : path.startsWith(href.slice(0, -1));
            return <Link key={href} href={href} aria-current={active ? "page" : undefined} className="hover:text-brand aria-[current=page]:text-brand">{label}</Link>;
          })}
          <Link href="/contact/" className="btn-solid min-h-11">Get a quote</Link>
        </nav>
      </div>
    </header>
  );
}
