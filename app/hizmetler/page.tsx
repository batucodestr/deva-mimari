import type { Metadata } from "next";
import Image from "next/image";
import Cta from "@/components/Cta";
import PageHero from "@/components/PageHero";
import { WhatsApp } from "@/components/Icons";
import { services, whatsappLink } from "@/lib/data";

export const metadata: Metadata = {
  title: "Hizmetler · Mutfak, Banyo Tadilatı ve Özel Mobilya",
  description: "Trabzon'da mutfak, banyo, TV ünitesi, giyinme odası ve komple tadilat hizmetleri. Özel ölçü üretim ve anahtar teslim uygulama.",
};

export default function Services() {
  return (
    <>
      <PageHero
        crumb="Hizmetler"
        eyebrow="Hizmetlerimiz"
        title="Profesyonel tadilat ve mobilya hizmetleri"
        lead="Hayalinizdeki yaşam alanını gerçeğe dönüştürmek için ihtiyacınız olan tüm hizmetleri tek elden sunuyoruz."
      />
      <section>
        <div className="container">
          {services.map((s, i) => (
            <div key={s.slug} id={s.slug} className={`service-block${i % 2 ? " reverse" : ""}`} style={{ scrollMarginTop: 80 }}>
              <div className="service-block-media">
                <Image src={s.image} alt={s.title} fill sizes="(max-width: 1080px) 100vw, 50vw" />
              </div>
              <div>
                <span className="eyebrow">0{i + 1} · Hizmet</span>
                <h2 className="h-lg">{s.title}</h2>
                <p>{s.summary}</p>
                <ul className="check-list">
                  {s.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
                <a
                  href={whatsappLink(`Merhaba, ${s.title.toLocaleLowerCase("tr")} hizmetiniz hakkında bilgi almak istiyorum.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <WhatsApp size={18} /> Teklif alın
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Cta />
    </>
  );
}
