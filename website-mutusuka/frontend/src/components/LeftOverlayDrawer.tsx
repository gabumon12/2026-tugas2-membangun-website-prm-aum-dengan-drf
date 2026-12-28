import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Navigation } from "./TopBar";
import { Socials } from "./Footer";
import { programs } from "./programs";
import { logout } from "../lib/auth";

function hasSession() {
  try {
    return Boolean(JSON.parse(sessionStorage.getItem("mutusuka.tokens") || "null")?.access);
  } catch {
    return false;
  }
}

export default function LeftOverlayDrawer({ close }: { close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, select] = useState<number | null>(null);
  const [signedIn] = useState(hasSession);
  const program = selected === null ? null : programs[selected];

  useEffect(() => {
    const panel = dialog.current!;
    panel.showModal();
    return () => panel.close();
  }, []);

  useEffect(() => {
    const panel = dialog.current!;
    panel.scrollTop = 0;
    panel.querySelector("button")?.focus();
  }, [selected]);

  function dismiss() {
    dialog.current?.close();
    close();
  }

  return (
    <dialog id="school-menu" ref={dialog} className={program ? "school-panel detail" : "school-panel"}
      aria-labelledby="panel-title"
      onCancel={event => { event.preventDefault(); dismiss(); }}
      onClick={event => {
        if (event.target !== event.currentTarget) return;
        const box = event.currentTarget.getBoundingClientRect();
        if (event.clientX < box.left || event.clientX >= box.right) dismiss();
      }}
      onKeyDown={event => {
        if (event.key !== "Tab") return;
        const items = event.currentTarget.querySelectorAll<HTMLElement>("button, a[href]");
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }}>
      <div className="drawer-header">
        <div className="drawer-header-top">
          <div>
            <h2 id="panel-title" className="drawer-title">{program?.nama ?? "SMK Mutusuka"}</h2>
            <p className="drawer-sub">{program ? "Program Keahlian" : "Dashboard Navigasi"}</p>
          </div>
          <button type="button" className="overlay-close" aria-label="Tutup menu" onClick={dismiss}>×</button>
        </div>
        <p className="drawer-meta">NPSN 20328105 | Akreditasi A | SMK Pusat Keunggulan</p>
      </div>
      {program ? (
        <section className="program-detail">
          <button type="button" className="menu-trigger" onClick={() => select(null)}>Kembali ke menu</button>
          <p>{program.desc}</p>
          <h3>Fokus pembelajaran</h3>
          <ul>{program.fokus.map(line => <li key={line}>{line}</li>)}</ul>
          <h3>Fasilitas praktik</h3>
          <p>{program.workshop}</p>
          <Link className="menu-trigger" onClick={dismiss} prefetch={false}
            href={"/kontak?subjek=" + encodeURIComponent("Informasi " + program.nama)}>Tanya Jurusan Ini</Link>
        </section>
      ) : (
        <>
          <section className="drawer-section">
            <h3 className="drawer-label">Navigasi Utama</h3>
            <Navigation close={dismiss} />
          </section>
          <section className="drawer-section">
            <h3 className="drawer-label">Pintasan 4 Jurusan</h3>
            {programs.map((item, index) => (
              <button type="button" className="drawer-shortcut-btn" key={item.id} onClick={() => select(index)}>
                <span className="drawer-shortcut-num">{item.num}</span>{item.nama}
              </button>
            ))}
          </section>
          <section className="drawer-section">
            <h3 className="drawer-label">Dashboard Pengurus</h3>
            <Link className="drawer-nav-btn" href={signedIn ? "/kelola" : "/masuk"} prefetch={false} onClick={dismiss}>
              {signedIn ? "Buka dashboard" : "Masuk sebagai pengurus"}
            </Link>
            {signedIn && <button type="button" className="drawer-nav-btn" onClick={() => { logout(); dismiss(); }}>Keluar</button>}
          </section>
          <section className="drawer-section">
            <h3 className="drawer-label">Media Sosial Resmi</h3>
            <div className="drawer-socials"><Socials /></div>
          </section>
        </>
      )}
    </dialog>
  );
}
