import Image from "next/image";
import Link from "next/link";
import { whatsappLink } from "@/lib/data";
import { ArrowRight, WhatsApp } from "./Icons";

export default function Cta() {
  return (
    <section className="cta section">
      <div className="cta-media">
        <Image src="/images/oturma-odasi.png" alt="" fill sizes="100vw" />
      </div>
      <div className="container on-dark">
        <div style={{ display: "grid", gap: 20 }}>
          <span className="eyebrow">Ücretsiz keşif</span>
          <h2 className="h-lg">Projenizi birlikte hayata geçirelim</h2>
          <p className="lead">Hayalinizdeki yaşam alanını birlikte tasarlayalım. Ücretsiz keşif ve danışmanlık için bize ulaşın.</p>
        </div>
        <div className="cta-actions">
          <Link href="/iletisim" className="btn btn-brass">İletişime geçin <ArrowRight /></Link>
          <a href={whatsappLink("Merhaba, ücretsiz keşif için bilgi almak istiyorum.")} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <WhatsApp size={18} /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
