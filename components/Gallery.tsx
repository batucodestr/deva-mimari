"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { categories, photos, type Category } from "@/lib/data";
import { ArrowLeft, ArrowRight, Close } from "./Icons";

export default function Gallery() {
  const [filter, setFilter] = useState<Category | "Tümü">("Tümü");
  const [index, setIndex] = useState<number | null>(null);

  const list = useMemo(() => (filter === "Tümü" ? photos : photos.filter((p) => p.category === filter)), [filter]);

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + list.length) % list.length)),
    [list.length]
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, step]);

  const current = index !== null ? list[index] : null;

  return (
    <>
      <div className="filters" role="group" aria-label="Kategori filtresi">
        {(["Tümü", ...categories] as const).map((c) => (
          <button key={c} className={`chip${filter === c ? " active" : ""}`} onClick={() => setFilter(c)} aria-pressed={filter === c}>
            {c}
            <small>{c === "Tümü" ? photos.length : photos.filter((p) => p.category === c).length}</small>
          </button>
        ))}
      </div>

      <div className="gallery">
        {list.map((p, i) => (
          <button key={p.src} className="gallery-item" onClick={() => setIndex(i)} aria-label={`${p.title} fotoğrafını büyüt`}>
            <Image src={p.src} alt={p.alt} width={800} height={1000} sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw" style={{ height: "auto" }} />
            <div className="tile-caption">
              <div><span>{p.category}</span><strong>{p.title}</strong></div>
            </div>
          </button>
        ))}
      </div>

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.title} onClick={close}>
          <button className="lb-btn" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Önceki"><ArrowLeft size={22} /></button>
          <figure onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-img">
              <Image src={current.src} alt={current.alt} fill sizes="90vw" />
            </div>
            <figcaption>
              {current.title}
              <span>{current.category} · {index! + 1} / {list.length}</span>
            </figcaption>
          </figure>
          <button className="lb-btn" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Sonraki"><ArrowRight size={22} /></button>
          <button className="lb-btn lb-close" onClick={close} aria-label="Kapat"><Close size={22} /></button>
        </div>
      )}
    </>
  );
}
