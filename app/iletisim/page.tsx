import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import { Clock, Instagram, Phone, Pin, WhatsApp } from "@/components/Icons";
import { site, whatsappLink } from "@/lib/data";

export const metadata: Metadata = {
  title: "İletişim · Ücretsiz Keşif ve Danışmanlık",
  description: "Trabzon'da tadilat ve özel mobilya projeniz için Deva Mimari ile iletişime geçin. Ücretsiz keşif ve danışmanlık.",
};

export default function Contact() {
  return (
    <>
      <PageHero
        crumb="İletişim"
        eyebrow="Bize ulaşın"
        title="Projeniz hakkında konuşalım"
        lead="Ücretsiz keşif ve danışmanlık için bizimle iletişime geçin."
      />

      <section className="section">
        <div className="container contact-grid">
          <div>
            <span className="eyebrow">İletişim bilgileri</span>
            <h2 className="h-md" style={{ marginTop: 18 }}>Size en uygun kanaldan ulaşın</h2>
            <div className="contact-list">
              <div className="contact-item">
                <span className="contact-icon"><Phone /></span>
                <div><small>Telefon</small><a href={site.phoneHref}>{site.phone}</a></div>
              </div>
              <div className="contact-item">
                <span className="contact-icon"><WhatsApp size={18} /></span>
                <div><small>WhatsApp</small><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">{site.phone}</a></div>
              </div>
              <div className="contact-item">
                <span className="contact-icon"><Pin /></span>
                <div><small>Adres</small>{site.address}</div>
              </div>
              <div className="contact-item">
                <span className="contact-icon"><Instagram /></span>
                <div><small>Instagram</small><a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">@{site.instagram}</a></div>
              </div>
              <div className="contact-item">
                <span className="contact-icon"><Clock /></span>
                <div><small>Keşif</small>Ücretsiz keşif için randevu alın</div>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <iframe
        className="map"
        title={`Deva Mimari konumu: ${site.address}`}
        src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=14&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </>
  );
}
