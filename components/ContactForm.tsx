"use client";

import { FormEvent } from "react";
import { services, whatsappLink } from "@/lib/data";
import { WhatsApp } from "./Icons";

export default function ContactForm() {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = [
      "Merhaba, web sitenizden yazıyorum.",
      `Ad Soyad: ${f.get("name")}`,
      `Telefon: ${f.get("phone")}`,
      f.get("subject") ? `Konu: ${f.get("subject")}` : "",
      `Mesaj: ${f.get("message")}`,
    ].filter(Boolean).join("\n");
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <form className="form-card" onSubmit={onSubmit}>
      <h2 className="h-md">Teklif isteyin</h2>
      <p>Formu doldurun; mesajınız WhatsApp üzerinden bize iletilecek.</p>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Ad soyad *</label>
          <input id="name" name="name" required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="phone">Telefon *</label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" />
        </div>
        <div className="field full">
          <label htmlFor="subject">Konu</label>
          <select id="subject" name="subject" defaultValue="">
            <option value="">Seçin</option>
            {services.map((s) => <option key={s.slug}>{s.title}</option>)}
            <option>Diğer</option>
          </select>
        </div>
        <div className="field full">
          <label htmlFor="message">Mesajınız *</label>
          <textarea id="message" name="message" required />
        </div>
      </div>
      <button type="submit" className="btn btn-primary" style={{ marginTop: 24, width: "100%" }}>
        <WhatsApp size={18} /> WhatsApp ile gönder
      </button>
      <p className="form-note">* işaretli alanlar zorunludur.</p>
    </form>
  );
}
