import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/data";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-serif" });
const sans = Manrope({ subsets: ["latin", "latin-ext"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Deva Mimari | Tadilat, Banyo Yenileme ve Özel Mobilya · Trabzon",
    template: "%s | Deva Mimari",
  },
  description:
    "Trabzon'da mutfak, banyo, giyinme odası ve komple iç mekan tadilatı. Özel ölçü mobilya, anahtar teslim uygulama ve ücretsiz keşif.",
  keywords: ["Trabzon tadilat", "Trabzon iç mimari", "banyo tadilatı Trabzon", "mutfak dolabı Trabzon", "özel ölçü mobilya", "giyinme odası", "TV ünitesi"],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "Deva Mimari",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  icons: { icon: "/favicon.ico" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Deva Mimari",
  url: site.url,
  logo: `${site.url}/logo.jpg`,
  image: `${site.url}/og-image.png`,
  telephone: "+90 533 374 61 17",
  foundingDate: String(site.founded),
  address: {
    "@type": "PostalAddress",
    addressLocality: site.district,
    addressRegion: site.city,
    addressCountry: "TR",
  },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  areaServed: { "@type": "City", name: site.city },
  sameAs: [site.instagramUrl],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
