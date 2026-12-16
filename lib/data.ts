// Sitedeki tüm içerik burada. Telefon, adres, rakamlar ve projeler buradan değiştirilir.

export const site = {
  name: "Deva Mimari",
  url: "https://www.devamimari.com",
  phone: "0533 374 61 17",
  phoneHref: "tel:05333746117",
  whatsapp: "905333746117",
  instagram: "devamimari",
  instagramUrl: "https://www.instagram.com/devamimari/",
  city: "Trabzon",
  district: "Merkez",
  address: "Merkez, Trabzon",
  mapQuery: "Trabzon Merkez",
  geo: { lat: 41.0027, lng: 39.7168 },
  founded: 1972,
};

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const nav = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/projeler", label: "Projeler" },
  { href: "/iletisim", label: "İletişim" },
];

export const stats = [
  { value: "50.000+", label: "Tamamlanan proje" },
  { value: "45.000+", label: "Mutlu müşteri" },
  { value: "1972", label: "Yılından beri" },
  { value: "%99", label: "Müşteri memnuniyeti" },
];

export type Service = {
  slug: string;
  title: string;
  summary: string;
  image: string;
  items: string[];
};

export const services: Service[] = [
  {
    slug: "mutfak",
    title: "Mutfak",
    summary:
      "Mutfağınızı baştan sona tasarlıyor ve yeniliyoruz. Özel ölçü dolap, tezgah, seramik kaplama, aydınlatma ve ankastre yerleşim dahil komple mutfak tadilatı.",
    image: "/projects/mutfak-1.jpg",
    items: [
      "Özel ölçü mutfak dolabı",
      "Ada, L ve U mutfak çözümleri",
      "Tezgah ve seramik kaplama",
      "Ankastre yerleşim ve tesisat",
      "LED aydınlatma",
      "Komple mutfak yenileme",
    ],
  },
  {
    slug: "tv-unitesi",
    title: "TV Ünitesi",
    summary:
      "LED aydınlatmalı, cam kapaklı vitrinli ve lambri panelli modern TV üniteleri tasarlıyoruz. Yaşam alanınıza şıklık ve işlevsellik katıyoruz.",
    image: "/images/tv-unitesi.png",
    items: [
      "Lambri panel TV ünitesi",
      "Cam kapaklı vitrin",
      "LED aydınlatma sistemi",
      "Gömme raf düzeni",
      "Kablo yönetimi",
      "Özel ölçü üretim",
    ],
  },
  {
    slug: "banyo",
    title: "Banyo",
    summary:
      "Banyonuzu sıfırdan yeniliyoruz. Seramik, fayans, vitrifiye, duşakabin ve banyo dolabı dahil komple banyo tadilatı ve yenileme.",
    image: "/projects/banyo-modern-1.jpg",
    items: [
      "Komple banyo tadilatı",
      "Seramik ve fayans döşeme",
      "Vitrifiye montajı",
      "Duşakabin ve küvet",
      "Banyo dolabı üretimi",
      "Su yalıtımı",
    ],
  },
  {
    slug: "ozel-tasarim",
    title: "Özel Tasarım",
    summary:
      "Giyinme odası, gardırop, çamaşır dolabı, dresuar ve kitaplık gibi özel ölçü mobilyalarınızı hayalinizdeki gibi tasarlıyor ve üretiyoruz.",
    image: "/images/giyinme-odasi.png",
    items: [
      "Giyinme odası tasarımı",
      "Gardırop sistemleri",
      "Çamaşır dolabı",
      "Dresuar",
      "Kitaplık ve vitrin",
      "Özel ölçü çözümler",
    ],
  },
  {
    slug: "tadilat",
    title: "Tadilat",
    summary:
      "Salon, tuvalet, merdiven ve tüm yaşam alanlarınızda anahtar teslim tadilat: mermer ve doğal taş işçiliği, boya, alçıpan, zemin kaplama, elektrik ve tesisat.",
    image: "/images/oturma-odasi.png",
    items: [
      "Salon tadilatı",
      "Tuvalet yenileme",
      "Mermer ve doğal taş işçiliği",
      "Merdiven kaplama",
      "Boya ve badana",
      "Alçıpan ve alçı işleri",
      "Zemin kaplama",
      "Elektrik ve tesisat",
    ],
  },
];

export const process = [
  { title: "Ücretsiz keşif", text: "Mekânınızı yerinde inceliyor, ihtiyaçlarınızı ve bütçenizi dinliyoruz." },
  { title: "Tasarım ve teklif", text: "Ölçülere göre tasarımı hazırlıyor, net bir fiyat ve takvim sunuyoruz." },
  { title: "Üretim ve uygulama", text: "Mobilyaları kendi atölyemizde üretiyor, uygulamayı ekibimizle yapıyoruz." },
  { title: "Teslim", text: "İşi temiz ve eksiksiz, söz verdiğimiz tarihte teslim ediyoruz." },
];

export const values = [
  { title: "Güven", text: "Her projede şeffaf iletişim ve dürüst yaklaşımla çalışıyoruz." },
  { title: "Kalite", text: "En iyi malzemeler ve titiz işçilikle üstün sonuçlar sunuyoruz." },
  { title: "Yenilik", text: "Modern tasarım eğilimlerini yakından takip ediyor, yenilikçi çözümler üretiyoruz." },
  { title: "Müşteri odaklılık", text: "Her projeyi kendi evimizmiş gibi özenle ve tutkuyla gerçekleştiriyoruz." },
];

export type Category = "Mutfak" | "Salon" | "Yatak Odası" | "Özel Mobilya" | "Banyo" | "Uygulama Süreci";

export const categories: Category[] = ["Mutfak", "Salon", "Yatak Odası", "Özel Mobilya", "Banyo", "Uygulama Süreci"];

export type Photo = { src: string; title: string; alt: string; category: Category };

export const photos: Photo[] = [
  { src: "/projects/mutfak-1.jpg", title: "Ada Mutfak", alt: "Ada mutfak tasarımı ve özel mutfak dolapları", category: "Mutfak" },
  { src: "/projects/proje-foto-44-11-a.jpeg", title: "Mutfak ve Oturma Odası", alt: "Modern mutfak ve oturma odası iç mekan tasarımı", category: "Mutfak" },
  { src: "/projects/proje-foto-44-11-b.jpeg", title: "Oturma Odası Detayı", alt: "Oturma odası dekorasyon detayı ve özel mobilya yerleşimi", category: "Salon" },
  { src: "/projects/proje-foto-44-11-c.jpeg", title: "İç Mekan Detayı", alt: "Modern iç mekan dekorasyonu ve tasarım detayı", category: "Salon" },
  { src: "/projects/tv-unitesi-2.jpg", title: "TV Ünitesi ve Vitrin", alt: "Lambri panelli LED aydınlatmalı TV ünitesi", category: "Salon" },
  { src: "/projects/proje-foto-46-00-a.jpeg", title: "Yatak Odası", alt: "Yatak odası dolabı ve duvar paneli projesi", category: "Yatak Odası" },
  { src: "/projects/proje-foto-46-00-b.jpeg", title: "Yatak Odası Detayı", alt: "Yatak odası dekorasyon detayı ve mobilya düzeni", category: "Yatak Odası" },
  { src: "/projects/giyinme-odasi.jpg", title: "Giyinme Odası", alt: "Özel ölçü giyinme odası ve gardırop tasarımı", category: "Özel Mobilya" },
  { src: "/projects/gardrop.jpg", title: "Gardırop", alt: "Özel gardırop dolabı ve iç düzenleme tasarımı", category: "Özel Mobilya" },
  { src: "/projects/vestiyer.jpg", title: "Çamaşır Dolabı", alt: "Fonksiyonel çamaşır dolabı ve depolama çözümü", category: "Özel Mobilya" },
  { src: "/projects/dresuar.jpg", title: "Dresuar", alt: "Modern dresuar ve dekoratif ayna tasarımı", category: "Özel Mobilya" },
  { src: "/projects/cam-dolap.jpg", title: "Cam Kapaklı Dolap", alt: "Cam kapaklı dolap ve raf sistemleri", category: "Özel Mobilya" },
  { src: "/projects/dolap.jpg", title: "Merdiven Altı Dolap", alt: "Merdiven altı dolap tasarımı ve depolama çözümleri", category: "Özel Mobilya" },
  { src: "/projects/proje-foto-42-52-a.jpeg", title: "Özel Dolap", alt: "Proje uygulama detaylarını gösteren iç mekan fotoğrafı", category: "Özel Mobilya" },
  { src: "/projects/proje-foto-42-52-b.jpeg", title: "Depolama Çözümü", alt: "Özel dolap ve depolama çözümünü gösteren proje fotoğrafı", category: "Özel Mobilya" },
  { src: "/projects/banyo-modern-1.jpg", title: "Banyo Tadilatı", alt: "Modern banyo tadilatı ve seramik döşeme", category: "Banyo" },
  { src: "/projects/banyo-modern-2.jpg", title: "Modern Banyo", alt: "Modern banyo tadilatı ve iç mekan yenileme", category: "Banyo" },
  { src: "/projects/banyo-modern-3.jpg", title: "Banyo Yenileme", alt: "Banyo tadilatı sonrası şık dekorasyon ve donanım", category: "Banyo" },
  { src: "/projects/banyo-modern-4.jpg", title: "Banyo Dekorasyonu", alt: "Modern banyo dekorasyonu ve tadilat sonrası tasarım", category: "Banyo" },
  { src: "/projects/banyo-modern-5.jpg", title: "Banyo Renovasyonu", alt: "Banyo tadilatı sonrası modern dekorasyon", category: "Banyo" },
  { src: "/projects/banyo-modern-6.jpg", title: "Duş Alanı", alt: "Banyo tadilatı ve modern seramik döşeme", category: "Banyo" },
  { src: "/projects/banyo-oncesi-1.jpg", title: "Seramik Döşeme", alt: "Seramik döşeme ve zemin kaplama tadilat çalışması", category: "Uygulama Süreci" },
  { src: "/projects/banyo-oncesi-3.jpg", title: "Banyo Tadilatı Öncesi", alt: "Banyo tadilat öncesi seramik döşeme çalışması", category: "Uygulama Süreci" },
  { src: "/projects/banyo-eski.jpg", title: "Eski Banyo", alt: "Eski banyonun tadilat öncesi görünümü", category: "Uygulama Süreci" },
  { src: "/projects/banyo-eski-2.jpg", title: "Tadilat Planlama", alt: "Eski banyo ve tadilat planlama fotoğrafı", category: "Uygulama Süreci" },
  { src: "/projects/proje-foto-42-52-c.jpeg", title: "Kaba İnşaat", alt: "Kaba inşaat aşamasında iç mekan proje çalışması", category: "Uygulama Süreci" },
];

export type Video = { src: string; title: string; text: string };

export const videos: Video[] = [
  { src: "/videos/giyinme-odasi.mp4", title: "Giyinme Odası", text: "Özel dolap tasarımı ve mobilya yerleşimi" },
  { src: "/videos/yasam-alani.mp4", title: "Yaşam Alanı Dönüşümü", text: "Modern yaşam alanı tadilatı ve dekorasyon" },
  { src: "/videos/minimal-tasarim.mp4", title: "Minimal Tasarım", text: "Minimal iç mekan ve modern dekorasyon" },
  { src: "/videos/proje-video-41-46.mp4", title: "Mutfak", text: "İç mekan tadilat projesinin video gösterimi" },
  { src: "/videos/proje-video-41-47.mp4", title: "Uygulama", text: "Tadilat ve özel mobilya uygulaması" },
  { src: "/videos/proje-video-42-23.mp4", title: "Salon", text: "Modern iç mekan ve dekorasyon" },
  { src: "/videos/proje-video-42-32.mp4", title: "Banyo ve Mobilya", text: "Banyo ve mobilya tadilatı" },
  { src: "/videos/proje-video-42-33.mp4", title: "TV Ünitesi", text: "Oturma odası ve dekorasyon projesi" },
  { src: "/videos/proje-video-42-34.mp4", title: "Mobilya Detayları", text: "Mobilya ve iç mekan detayları" },
  { src: "/videos/proje-video-42-36.mp4", title: "Yatak Odası", text: "Yatak odası ve dolap projesi" },
];
