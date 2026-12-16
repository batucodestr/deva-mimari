import Image from "next/image";
import Link from "next/link";
import Cta from "@/components/Cta";
import { ArrowRight, Phone } from "@/components/Icons";
import { photos, process, services, site, stats, videos } from "@/lib/data";

const featured = [
  photos.find((p) => p.src.includes("mutfak-1"))!,
  photos.find((p) => p.src.includes("tv-unitesi-2"))!,
  photos.find((p) => p.src.includes("giyinme-odasi"))!,
  photos.find((p) => p.src.includes("banyo-modern-2"))!,
  photos.find((p) => p.src.includes("46-00-a"))!,
  photos.find((p) => p.src.includes("dresuar"))!,
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-media">
          <Image src="/images/hero-salon.png" alt="Modern salon ve açık mutfak iç mimari tasarımı" fill priority sizes="100vw" />
        </div>
        <div className="container hero-content on-dark">
          <span className="eyebrow">{site.city} · {site.founded}&apos;den beri</span>
          <h1 className="h-xl">Yaşam alanlarınızı <em>yeniden</em> tasarlıyoruz</h1>
          <p className="lead">Mutfak, banyo, giyinme odası ve komple iç mekan dönüşümünde özel ölçü tadilat ve mobilya çözümleri.</p>
          <div className="hero-actions">
            <Link href="/projeler" className="btn btn-brass">Projelerimizi inceleyin <ArrowRight /></Link>
            <a href={site.phoneHref} className="btn btn-ghost"><Phone size={16} /> Bizi arayın</a>
          </div>
          <div className="hero-stats">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head split">
            <div style={{ display: "grid", gap: 18 }}>
              <span className="eyebrow">Hizmetlerimiz</span>
              <h2 className="h-lg">A&apos;dan Z&apos;ye iç mekan çözümleri</h2>
            </div>
            <Link href="/hizmetler" className="link-arrow">Tüm hizmetler <ArrowRight size={16} /></Link>
          </div>
          <div className="service-list">
            {services.map((s, i) => (
              <Link key={s.slug} href={`/hizmetler#${s.slug}`} className="service-row">
                <span className="service-num">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.summary}</p>
                <div className="service-thumb">
                  <Image src={s.image} alt={s.title} fill sizes="220px" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container">
          <div className="section-head split">
            <div style={{ display: "grid", gap: 18 }}>
              <span className="eyebrow">Portfolyo</span>
              <h2 className="h-lg">Öne çıkan projeler</h2>
              <p className="lead">Mutfak, banyo, yatak odası, giyinme odası ve özel ölçü mobilyada tamamladığımız işlerden seçmeler.</p>
            </div>
            <Link href="/projeler" className="link-arrow">Tüm projeler <ArrowRight size={16} /></Link>
          </div>
          <div className="featured-grid">
            {featured.map((p, i) => (
              <Link key={p.src} href="/projeler" className="tile">
                <Image src={p.src} alt={p.alt} fill sizes={i === 0 ? "(max-width: 900px) 100vw, 60vw" : "(max-width: 900px) 50vw, 35vw"} />
                <div className="tile-caption">
                  <div><span>{p.category}</span><strong>{p.title}</strong></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-navy">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Çalışma şeklimiz</span>
            <h2 className="h-lg">Keşiften teslime, tek elden</h2>
          </div>
          <div className="process">
            {process.map((p, i) => (
              <div key={p.title} className="process-step">
                <span className="process-num">0{i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head split">
            <div style={{ display: "grid", gap: 18 }}>
              <span className="eyebrow">Videolar</span>
              <h2 className="h-lg">Projelerimiz yakından</h2>
            </div>
            <Link href="/projeler#videolar" className="link-arrow">Tüm videolar <ArrowRight size={16} /></Link>
          </div>
          <div className="video-grid">
            {videos.slice(0, 3).map((v) => (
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
