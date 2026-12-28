"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "../lib/api";

type Related = { nama: string; url: string };

const defaults = [
  { nama: "Website Resmi SMK Muhammadiyah 1 Surakarta", url: "https://mutusuka.sch.id/" },
  { nama: "PDM Kota Surakarta", url: "https://muhammadiyahsolo.com/" },
  { nama: "PP Muhammadiyah", url: "https://muhammadiyah.or.id/" },
];

export function Socials() {
  return (
    <div className="social-list">
      <a href="https://www.instagram.com/smk_mutusuka" target="_blank" rel="noopener noreferrer">Instagram · @smk_mutusuka</a>
      <a href="https://www.tiktok.com/@smk_mutusuka" target="_blank" rel="noopener noreferrer">TikTok · @smk_mutusuka</a>
      <a href="https://www.facebook.com/share/1AEmSqscSG/" target="_blank" rel="noopener noreferrer">Facebook · Smk Mutusuka</a>
      <a href="https://www.threads.com/@smk_mutusuka" target="_blank" rel="noopener noreferrer">Threads · @smk_mutusuka</a>
      <a href="https://x.com/SMKMUTUSUKa" target="_blank" rel="noopener noreferrer">X · @SMKMUTUSUKa</a>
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
              <a href="tel:+6285113634442">0851-1363-4442</a>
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
          <p>Website ini dibuat untuk tugas kuliah Pemrograman Web berbasis Framework (TIF1336), bukan website resmi SMK Muhammadiyah 1 Surakarta.</p>
          <p className="attr">Logo Muhammadiyah: K. H. Siradj Dahlan, vektor oleh Hibensis, via Wikimedia Commons, lisensi <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p>
          <p className="attr">Foto hero: <a href="https://mutusuka.sch.id/">Website Resmi SMK Muhammadiyah 1 Surakarta (mutusuka.sch.id)</a>.</p>
        </div>
      </div>
    </footer>
  );
}
