import Link from "next/link";

export default function PageHero({ eyebrow, title, lead, crumb }: { eyebrow: string; title: string; lead: string; crumb: string }) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="crumbs"><Link href="/">Ana Sayfa</Link><span>/</span><span>{crumb}</span></div>
        <div style={{ marginTop: 40 }}><span className="eyebrow">{eyebrow}</span></div>
        <h1 className="h-xl">{title}</h1>
        <p className="lead">{lead}</p>
      </div>
    </section>
  );
}
