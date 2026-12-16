"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/data";
import { Close, Menu, Phone } from "./Icons";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
    <header className="header">
      <div className="container">
        <Link href="/" className="brand" aria-label="Deva Mimari ana sayfa">
          <Image src="/logo.jpg" alt="" width={44} height={44} priority />
          <span className="brand-text">
            <span className="brand-name">DEVA MİMARİ</span>
            <span className="brand-sub">İç mimari · Tadilat</span>
          </span>
        </Link>

        <nav className="nav" aria-label="Ana menü">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className={isActive(item.href) ? "active" : ""}>
              {item.label}
            </Link>
          ))}
          <a href={site.phoneHref} className="btn btn-primary header-cta">
            <Phone size={16} /> {site.phone}
          </a>
        </nav>

        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label={open ? "Menüyü kapat" : "Menüyü aç"} aria-expanded={open}>
          {open ? <Close size={26} /> : <Menu size={26} />}
        </button>
      </div>
    </header>

      {open && (
        <nav className="mobile-nav" aria-label="Mobil menü">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
          <a href={site.phoneHref} className="btn btn-primary">
            <Phone size={16} /> {site.phone}
          </a>
        </nav>
      )}
    </>
  );
}
