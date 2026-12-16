import type { Metadata } from "next";
import Image from "next/image";
import Cta from "@/components/Cta";
import PageHero from "@/components/PageHero";
import { site, stats, values } from "@/lib/data";

export const metadata: Metadata = {
  title: "Hakkımızda · Trabzon Tadilat ve Mobilya",
  description: "Deva Mimari, 1972'den beri Trabzon'da tadilat, iç mimari ve özel ölçü mobilya alanında hizmet veriyor.",
};

export default function About() {
  return (
    <>
      <PageHero
        crumb="Hakkımızda"
        eyebrow="Hakkımızda"
        title="Mekânları dönüştürüyor, hayatları güzelleştiriyoruz"
        lead="Deva Mimari olarak yaşam alanlarınızı hayalinizdeki gibi tasarlıyor ve uyguluyoruz."
      />

      <section className="section">
        <div className="container split">
          <div className="split-media">
            <Image src="/images/oturma-odasi.png" alt="Lacivert koltuklu modern oturma odası tasarımı" fill sizes="(max-width: 1080px) 100vw, 50vw" />
            <div className="badge-year"><strong>{site.founded}</strong><span>Yılından beri</span></div>
          </div>
          <div className="split-body">
            <span className="eyebrow">Hikayemiz</span>
            <h2 className="h-lg">Tutkuyla başlayan bir yolculuk</h2>
            <p>
              Deva Mimari, {site.city}&apos;da tadilat ve iç mimari alanında uzmanlaşmış bir firma olarak kuruldu. Yılların getirdiği deneyim ve birikimle konut, ofis ve ticari mekânlarda modern, işlevsel ve estetik çözümler sunuyoruz.
            </p>
            <p>
              Amacımız her projeyi benzersiz kılmak ve müşterilerimizin hayallerini en ince ayrıntısına kadar gerçeğe dönüştürmek. Özel ölçü mobilya üretiminden komple tadilata, iç mimari tasarımdan dekorasyona kadar geniş bir yelpazede hizmet veriyoruz.
            </p>
            <p>
              {site.city}&apos;daki atölyemizde profesyonel ekibimizle her işi titizlikle, zamanında ve bütçenize uygun olarak tamamlıyoruz.
            </p>
          </div>
        </div>
      </section>

      <section className="section-sm bg-navy">
        <div className="container stats-band">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="split-body">
            <span className="eyebrow">Vizyonumuz</span>
            <h2 className="h-lg">Modern yaşam alanları için yenilikçi çözümler</h2>
            <p>
              Minimalist ve modern çizgilerle işlevselliği estetikle birleştiren tasarımlar üretiyoruz. Her mekânın kendine özgü bir ruhu olduğuna inanıyor ve bu ruhu yakalayarak projelendiriyoruz.
            </p>
            <p>
              Sektördeki son eğilimleri takip ediyor, kaliteli malzeme ve uzman işçilikle her projede farkımızı ortaya koyuyoruz.
            </p>
          </div>
          <div className="split-media">
            <Image src="/images/giyinme-odasi.png" alt="Cam kapaklı, aydınlatmalı giyinme odası tasarımı" fill sizes="(max-width: 1080px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Değerlerimiz</span>
            <h2 className="h-lg">Bizi biz yapan değerler</h2>
          </div>
          <div className="values">
            {values.map((v, i) => (
              <div key={v.title} className="value-card">
                <span className="process-num">0{i + 1}</span>
                <h3 className="h-sm">{v.title}</h3>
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
