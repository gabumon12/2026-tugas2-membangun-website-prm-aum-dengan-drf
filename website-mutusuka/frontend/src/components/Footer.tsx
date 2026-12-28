"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "../lib/api";

type Related = { nama: string; url: string };

const defaults = [
  { nama: "Website Resmi SMK Muhammadiyah 1 Surakarta", url: "https://mutusuka.sch.id/" },
  { nama: "PDM Kota Surakarta", url: "https://muhammadiyahsolo.com/" },
  { nama: "PP Muhammadiyah", url: "https://muhammadiyah.or.id/" },
];

type SocialItem = {
  id: "instagram" | "tiktok" | "facebook" | "threads" | "x";
  label: string;
  href: string;
};

export const socialItems: SocialItem[] = [
  {
    id: "instagram",
    label: "Instagram · @smk_mutusuka",
    href: "https://www.instagram.com/smk_mutusuka",
  },
  {
    id: "tiktok",
    label: "TikTok · @smk_mutusuka",
    href: "https://www.tiktok.com/@smk_mutusuka",
  },
  {
    id: "facebook",
    label: "Facebook · Smk Mutusuka",
    href: "https://www.facebook.com/share/1AEmSqscSG/",
  },
  {
    id: "threads",
    label: "Threads · @smk_mutusuka",
    href: "https://www.threads.com/@smk_mutusuka",
  },
  {
    id: "x",
    label: "X · @SMKMUTUSUKa",
    href: "https://x.com/SMKMUTUSUKa",
  },
];

export function SocialIcon({ id, className = "social-icon" }: { id: SocialItem["id"]; className?: string }) {
  switch (id) {
    case "instagram":
      return (
        <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
        </svg>
      );
    case "facebook":
      return (
        <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      );
    case "threads":
      return (
        <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z" />
        </svg>
      );
    case "x":
      return (
        <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
        </svg>
      );
  }
}

export function WhatsAppIcon({ className = "social-icon" }: { className?: string }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function Socials({
  className = "social-list",
  linkClassName,
  iconClassName = "social-icon",
}: {
  className?: string;
  linkClassName?: string;
  iconClassName?: string;
}) {
  return (
    <div className={className}>
      {socialItems.map(({ id, label, href }) => (
        <a
          key={id}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClassName}
        >
          <SocialIcon id={id} className={iconClassName} />
          <span>{label}</span>
        </a>
      ))}
    </div>
  );
}

export default function Footer() {
  const [links, setLinks] = useState<Related[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    let active = true;
    apiFetch<Related[]>("/api/tautan/", { signal: controller.signal })
      .then(data => {
        if (!Array.isArray(data)) throw new Error("Format tautan tidak sesuai");
        if (active) setLinks(data.filter(item =>
          typeof item?.nama === "string" && typeof item.url === "string" && /^https?:\/\//i.test(item.url)
        ));
      })
      .catch(() => { if (active) setFailed(true); })
      .finally(() => clearTimeout(timer));
    return () => { active = false; clearTimeout(timer); controller.abort(); };
  }, []);

  return (
    <footer className="site-footer">
      <div className="school-width">
        <div className="footer-grid">
          <section>
            <h2 className="footer-heading">SMK Muhammadiyah 1 Surakarta</h2>
            <p>SMK Pusat Keunggulan · Akreditasi A · NPSN 20328105</p>
            <p>Jl. Kahayan 1 No.1, Joyotakan, Kec. Serengan, Kota Surakarta, Jawa Tengah 57157</p>
            <div className="footer-contact">
              <a
                href="https://wa.me/6285113634442"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-wa-link"
                aria-label="WhatsApp SMK Muhammadiyah 1 Surakarta 0851-1363-4442"
              >
                <WhatsAppIcon className="social-icon" />
                <span>0851-1363-4442 (WhatsApp)</span>
              </a>
              <a href="tel:+62271646940">(0271) 646 940</a>
              <a href="mailto:smk_muh1ska@yahoo.com">smk_muh1ska@yahoo.com</a>
            </div>
          </section>
          <section>
            <h2 className="footer-heading">Tautan Terkait</h2>
            <ul className="footer-links">
              {(links?.length ? links : defaults).map(({ nama, url }) => (
                <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{nama}</a></li>
              ))}
            </ul>
            <small role="status">{failed ? "Tautan terbaru belum dapat dimuat." :
              links === null ? "Memuat tautan…" : !links.length ? "Belum ada tautan tambahan." : ""}</small>
          </section>
          <section><h2 className="footer-heading">Media Sosial Resmi</h2><Socials /></section>
        </div>
        <div className="footer-legal">
          <p>© 2026 SMK Muhammadiyah 1 Surakarta · Amal Usaha Muhammadiyah di bawah naungan PDM Kota Surakarta.</p>
          <p className="attr">Foto lingkungan sekolah: <a href="https://mutusuka.sch.id/" target="_blank" rel="noopener noreferrer">mutusuka.sch.id</a>.</p>
        </div>
      </div>
    </footer>
  );
}
