import Link from "next/link";
import Image from "next/image";
import { nav, services, site, whatsappLink } from "@/lib/data";
import { WhatsApp } from "./Icons";

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Link href="/" className="brand">
                <Image src="/logo.jpg" alt="" width={44} height={44} />
                <span className="brand-text">
                  <span className="brand-name">DEVA MİMARİ</span>
                  <span className="brand-sub">İç mimari · Tadilat</span>
                </span>
              </Link>
              <p className="footer-about">
                {site.city}&apos;da modern yaşam alanları için özel ölçü tadilat ve mobilya çözümleri. {site.founded}&apos;den beri.
              </p>
            </div>
            <div>
              <h4>Sayfalar</h4>
              <ul>
                {nav.map((n) => (
                  <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Hizmetler</h4>
              <ul>
                {services.map((s) => (
                  <li key={s.slug}><Link href={`/hizmetler#${s.slug}`}>{s.title}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h4>İletişim</h4>
              <ul>
                <li><a href={site.phoneHref}>{site.phone}</a></li>
                <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
                <li><a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">@{site.instagram}</a></li>
                <li>{site.address}</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Deva Mimari. Tüm hakları saklıdır.</span>
            <span>{site.address}</span>
          </div>
        </div>
      </footer>
      <a className="wa-float" href={whatsappLink("Merhaba, projem hakkında bilgi almak istiyorum.")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp ile yazın">
        <WhatsApp />
      </a>
    </>
  );
}
