import Link from "next/link";
import { usePathname } from "next/navigation";
import Brand from "./Brand";

const routes = [
  ["/", "Beranda", "Beranda"],
  ["/profil", "Profil", "Profil dan Sarpras"],
  ["/layanan", "Layanan", "Jurusan dan Ekstrakurikuler"],
  ["/berita", "Berita", "Berita Sekolah"],
  ["/agenda", "Agenda", "Agenda dan Kalender"],
  ["/kontak", "Kontak", "Kontak"],
];

export function Navigation({ close }: { close?: () => void }) {
  const path = usePathname();
  return (
    <nav className={close ? "drawer-nav" : "desktop-nav"}
      aria-label={close ? "Menu dalam panel" : "Navigasi utama"}>
      {routes.map(([url, title, detail]) => (
        <Link key={url} href={url} prefetch={false} onClick={close}
          className={close ? "drawer-nav-btn" : "nav-link"}
          aria-current={path === url || path.startsWith(url + "/") ? "page" : undefined}>
          {close ? detail : title}
        </Link>
      ))}
    </nav>
  );
}

type Props = { trigger: React.Ref<HTMLButtonElement>; open: boolean; show: () => void };

export default function TopBar({ trigger, open, show }: Props) {
  return (
    <header className="topbar">
      <div className="school-width topbar-inner">
        <Link className="brand" href="/">
          <Brand />
          <span className="brand-text">
            <span className="brand-name">SMK Mutusuka</span>
            <span className="brand-sub">SMK Muhammadiyah 1 Surakarta</span>
          </span>
        </Link>
        <Navigation />
        <div className="topbar-right">
          <span className="topbar-status-link">Akreditasi A</span>
          <button type="button" ref={trigger} className="menu-trigger" onClick={show}
            aria-haspopup="dialog" aria-expanded={open} aria-controls={open ? "school-menu" : undefined}>
            Menu
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M2 4H16M2 9H16M2 14H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
