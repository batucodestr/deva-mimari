import type { Metadata } from "next";
import Cta from "@/components/Cta";
import Gallery from "@/components/Gallery";
import PageHero from "@/components/PageHero";
import { videos } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projeler · Tamamlanan Tadilat ve Mobilya Galerisi",
  description: "Trabzon'da tamamladığımız mutfak, banyo, yatak odası, giyinme odası ve özel mobilya projelerinin fotoğraf ve videoları.",
};

export default function Projects() {
  return (
    <>
      <PageHero
        crumb="Projeler"
        eyebrow="Portfolyo"
        title="Projelerimiz"
        lead="Mutfak, banyo, yatak odası, giyinme odası ve özel mobilya projelerimizin fotoğraf ve videoları."
      />

      <section className="section">
        <div className="container">
          <Gallery />
        </div>
      </section>

      <section id="videolar" className="section bg-surface" style={{ scrollMarginTop: 60 }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Videolar</span>
            <h2 className="h-lg">Projelerimiz yakından</h2>
          </div>
          <div className="video-grid">
            {videos.map((v) => (
              <div key={v.src} className="video-card">
                <video src={v.src} controls muted playsInline preload="metadata" />
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
