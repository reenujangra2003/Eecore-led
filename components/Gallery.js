"use client";
import { useState } from "react";

export default function Gallery({ images, name }) {
  const [i, setI] = useState(0);
  return (
    <div className="min-w-0">
      <div className="aspect-square rounded-3xl border border-line bg-white p-5 sm:p-8">
        <img src={images[i].src} alt={name} className="size-full object-contain" />
      </div>
      {images.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-3">
          {images.map((m, n) => (
            <button key={m.src} aria-pressed={n === i} aria-label={`Show photo ${n + 1}`} onClick={() => setI(n)} className="size-20 rounded-xl border-2 border-line p-1.5 aria-pressed:border-brand">
              <img src={m.src} alt="" className="size-full object-contain" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
