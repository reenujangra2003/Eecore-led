"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import products from "@/data/products.json";

// Columns of the catalogue spec tables become selectable pitches.
function options(slug) {
  const specs = products.find((p) => p.slug === slug).specs;
  const row = (name) => specs.find((r) => r[0] === name);
  return specs[0].slice(1).map((label, i) => ({
    label: label.split(" ")[0],
    mm: parseFloat(row("Pixel Pitch")[i + 1]),
    density: row("Pixel Density")[i + 1].replace("px/m2", "px/m²"),
    distance: row("Viewing Distance")[i + 1],
    brightness: row("Brightness")[i + 1],
  }));
}
const sets = {
  Indoor: { slug: "indoor-led-video-wall", list: options("indoor-led-video-wall") },
  Outdoor: { slug: "outdoor-led-video-wall", list: options("outdoor-led-video-wall") },
};

export default function PitchExplorer() {
  const [env, setEnv] = useState("Indoor");
  const [i, setI] = useState(2);
  const canvas = useRef(null);
  const set = sets[env];
  const o = set.list[i];

  useEffect(() => {
    const el = canvas.current;
    const img = new Image();
    let dead = false;
    const draw = () => {
      if (dead || !img.complete || !img.naturalWidth) return;
      const W = (el.width = 960), H = (el.height = 600);
      const cell = Math.max(4, o.mm * 3.2); // on-screen dot spacing, proportional to pitch
      const cols = Math.ceil(W / cell), rows = Math.ceil(H / cell);
      const small = document.createElement("canvas");
      small.width = cols; small.height = rows;
      const s = small.getContext("2d", { willReadFrequently: true });
      const k = Math.max(cols / img.width, rows / img.height);
      s.drawImage(img, (cols - img.width * k) / 2, (rows - img.height * k) / 2, img.width * k, img.height * k);
      const px = s.getImageData(0, 0, cols, rows).data;
      const c = el.getContext("2d");
      c.fillStyle = "#000"; c.fillRect(0, 0, W, H);
      for (let y = 0; y < rows; y++)
        for (let x = 0; x < cols; x++) {
          const n = (y * cols + x) * 4;
          c.fillStyle = `rgb(${px[n]},${px[n + 1]},${px[n + 2]})`;
          c.beginPath();
          c.arc(x * cell + cell / 2, y * cell + cell / 2, cell * 0.43, 0, 7);
          c.fill();
        }
    };
    img.onload = draw;
    img.src = "/img/cube.webp";
    draw();
    return () => { dead = true; };
  }, [o.mm]);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
      <div>
        <h2 className="h2">Which pixel pitch do you need?</h2>
        <p className="lede mt-5">Pitch is the gap between two LEDs. The closer your audience stands, the smaller it should be.</p>
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Environment">
          {Object.keys(sets).map((k) => (
            <button key={k} className="chip" aria-pressed={k === env} onClick={() => { setEnv(k); setI(k === "Indoor" ? 2 : 1); }}>{k}</button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Pixel pitch">
          {set.list.map((p, n) => <button key={p.label} className="chip" aria-pressed={n === i} onClick={() => setI(n)}>{p.label}</button>)}
        </div>
        <dl aria-live="polite" className="mt-9 grid grid-cols-2 gap-6 border-t border-line pt-8">
          {[["Viewing distance", o.distance], ["Brightness", o.brightness], ["Pixel density", o.density], ["Pixel pitch", `${o.mm} mm`]].map(([t, d]) => (
            <div key={t}><dt className="text-sm text-muted">{t}</dt><dd className="mt-1 font-display text-lg font-medium sm:text-xl">{d}</dd></div>
          ))}
        </dl>
        <Link className="btn-line mt-9" href={`/products/${set.slug}/`}>See {env.toLowerCase()} specifications</Link>
      </div>
      <div>
        <div className="rounded-2xl border-8 border-white bg-black shadow-[0_40px_80px_-32px_rgba(18,90,31,0.45)]">
          <canvas ref={canvas} className="block aspect-[16/10] w-full rounded-lg" role="img" aria-label={`Illustration of dot spacing at ${o.label}`} />
        </div>
        <p className="mt-4 text-sm text-muted">Illustration only. Dots are enlarged to show the difference between pitches.</p>
      </div>
    </div>
  );
}
