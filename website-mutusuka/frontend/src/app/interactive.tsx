"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import { programs } from "../components/programs";
import { gedungData, bengkelData, ekskulData } from "./school";
import type { dasar } from "./data";
export type Service = {
  nama: string;
  slug: string;
  kategori: string;
  ringkasan: string;
  deskripsi: string;
};
export function Hero({ p }: { p: typeof dasar }) {
  const [missing, hide] = useState(false);
  return (
    <section className="hero-fullbleed">
      {!missing && (
        <Image
          className="hero-bg-img"
          width={1440}
          height={680}
          unoptimized
          fetchPriority="high"
          loading="eager"
          src={p.gambar_hero}
          alt="Lingkungan SMK Muhammadiyah 1 Surakarta"
          onError={() => hide(true)}
        />
      )}
      <div className="hero-scrim" />
      <div className="school-width hero-inner">
        <div className="hero-copy">
          <p className="hero-meta">
            {p.status_sekolah} · NPSN {p.npsn} · Akreditasi {p.akreditasi}
          </p>
          <h1 className="hero-title">{p.nama}</h1>
          <p className="hero-desc">{p.tagline || p.visi}</p>
          <div className="hero-actions">
            <a className="btn btn-light" href="/kontak">
              Informasi SPMB
            </a>
            <a className="btn btn-outline-light" href="/profil">
              Profil Sekolah
            </a>
          </div>
          <p className="hero-location">
            Joyotakan, Serengan, Surakarta · 4 Program Keahlian Teknik
          </p>
        </div>
      </div>
    </section>
  );
}
export function Programs({ services }: { services: Service[] | null }) {
  const [i, pick] = useState(0),
    [j, choose] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const p = programs[i],
    live = services?.find((x) => x.slug === p.id || x.nama === p.nama);
  const club = ekskulData[j];
  const description = (nama: string, desc: string) =>
    services?.find((x) => x.nama === nama)?.ringkasan || desc;
  return (
    <>
      <section id="jurusan" className="section school-width">
        <h2 className="section-title">Program Keahlian</h2>
        <div className="master-detail">
          <div className="jurusan-picker">
            {programs.map((item, n) => (
              <button
                type="button"
                key={item.id}
                className="jurusan-pick-btn"
                aria-pressed={n === i}
                onClick={() => pick(n)}
              >
                <span className="pick-left">
                  <span className="pick-num">{item.num}</span>
                  <span className="pick-name">{item.nama}</span>
                </span>
              </button>
            ))}
          </div>
          <div className="jurusan-spotlight" aria-live="polite">
            <p className="spot-kicker">Jurusan {p.num}</p>
            <h3 className="spot-title">{p.nama}</h3>
            <p className="spot-desc">{live?.ringkasan || p.desc}</p>
            <p className="spot-workshop">{p.workshop}</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => dialog.current?.showModal()}
            >
              Detail jurusan
            </button>
          </div>
        </div>
        <dialog
          className="school-panel detail program-detail"
          ref={dialog}
          aria-label={p.nama}
          onClick={(e) => {
            if (e.clientX < e.currentTarget.getBoundingClientRect().left)
              e.currentTarget.close();
          }}
        >
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => dialog.current?.close()}
          >
            Tutup
          </button>
          <h3 className="section-title">{p.nama}</h3>
          <p>{live?.deskripsi || p.desc}</p>
          <h4>Fokus pembelajaran</h4>
          <ul>
            {p.fokus.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <h4>Tempat praktik</h4>
          <p>{p.workshop}</p>
        </dialog>
      </section>
      <section id="tefa" className="contrast-band">
        <div className="school-width">
          <h2 className="section-title">Teaching Factory dan Unit Produksi</h2>
          <div className="tefa-grid">
            {bengkelData.slice(4).map((x) => (
              <article className="tefa-block" key={x.nama}>
                <span className="tefa-tag">{x.kategori}</span>
                <h3 className="tefa-name">{x.nama}</h3>
                <p className="tefa-desc">{description(x.nama, x.info)}</p>
              </article>
            ))}
          </div>
          <a href="/profil#sarana" className="btn btn-outline-light">
            Lihat seluruh fasilitas
          </a>
          <div className="ekskul-interactive" id="ekskul">
            <div>
              <h2 className="section-title">Ekstrakurikuler</h2>
              <div className="ekskul-chips">
                {ekskulData.map((x, n) => (
                  <button
                    type="button"
                    key={x.nama}
                    className="ekskul-btn"
                    aria-pressed={j === n}
                    onClick={() => choose(n)}
                  >
                    {x.nama}
                  </button>
                ))}
              </div>
            </div>
            <div className="ekskul-detail" aria-live="polite">
              <h3 className="ekskul-detail-name">{club.nama}</h3>
              <p className="ekskul-detail-desc">
                {description(club.nama, club.desc)}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export function Facilities({
  rooms,
  shops,
}: {
  rooms: string[];
  shops: string[];
}) {
  const [q, search] = useState("");
  const [tab, setTab] = useState<"semua" | "gedung" | "bengkel">("semua");
  const detailsMap = [...gedungData, ...bengkelData];

  const allItems = [
    ...rooms.map((nama) => ({
      nama,
      tipe: "Gedung" as const,
      group: "gedung" as const,
      info:
        detailsMap.find((y) => y.nama === nama)?.info ||
        "Rincian belum tersedia.",
    })),
    ...shops.map((nama) => ({
      nama,
      tipe: "Bengkel & TeFa" as const,
      group: "bengkel" as const,
      info:
        detailsMap.find((y) => y.nama === nama)?.info ||
        "Rincian belum tersedia.",
    })),
  ].map((item, idx) => ({
    ...item,
    nomor: String(idx + 1).padStart(2, "0"),
  }));

  const keyword = q.trim().toLowerCase();
  const filtered = allItems.filter((item) => {
    const matchTab = tab === "semua" || item.group === tab;
    const matchQuery =
      !keyword ||
      item.nama.toLowerCase().includes(keyword) ||
      item.info.toLowerCase().includes(keyword) ||
      item.tipe.toLowerCase().includes(keyword);
    return matchTab && matchQuery;
  });

  const tabs: { key: "semua" | "gedung" | "bengkel"; label: string }[] = [
    { key: "semua", label: `Semua (${allItems.length})` },
    { key: "gedung", label: `Gedung & Ruang (${rooms.length})` },
    { key: "bengkel", label: `Bengkel & TeFa (${shops.length})` },
  ];

  return (
    <section id="sarana" className="section school-width">
      <div className="section-head">
        <div>
          <p className="profil-section-kicker">Fasilitas Belajar & Praktik</p>
          <h2 className="section-title">Sarana dan Prasarana</h2>
          <p className="section-sub">
            Klik setiap ruang atau bengkel untuk membaca fungsi utamanya.
          </p>
        </div>
      </div>

      <div className="sarpras-toolbar">
        <div
          className="sarpras-tabs"
          role="group"
          aria-label="Filter kategori fasilitas"
        >
          {tabs.map((item) => (
            <button
              key={item.key}
              type="button"
              className="sarpras-tab"
              aria-pressed={tab === item.key}
              onClick={() => setTab(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <label className="sarpras-search-label" htmlFor="cari-fasilitas">
          Cari fasilitas
          <input
            id="cari-fasilitas"
            name="cari_fasilitas"
            type="search"
            placeholder="Misalnya, bengkel atau masjid"
            value={q}
            onChange={(e) => search(e.target.value)}
          />
        </label>
      </div>

      {!allItems.length ? (
        <div className="sarpras-empty">
          <p>Data sarana dan prasarana belum tersedia.</p>
        </div>
      ) : !filtered.length ? (
        <div className="sarpras-empty" role="status">
          <p>
            Tidak ada fasilitas yang cocok dengan &ldquo;{q.trim()}&rdquo;
            {tab !== "semua" ? " pada kategori yang dipilih" : ""}.
          </p>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              search("");
              setTab("semua");
            }}
          >
            Reset pencarian
          </button>
        </div>
      ) : (
        <div className="sarpras-list">
          {filtered.map((item) => (
            <details key={item.nama} className="sarpras-item">
              <summary className="sarpras-summary">
                <span className="sarpras-summary-left">
                  <span className="sarpras-num">{item.nomor}</span>
                  <span className="sarpras-name">{item.nama}</span>
                </span>
                <span
                  className={
                    item.group === "bengkel"
                      ? "sarpras-tag sarpras-tag-tefa"
                      : "sarpras-tag"
                  }
                >
                  {item.tipe}
                </span>
              </summary>
              <p className="sarpras-info">{item.info}</p>
            </details>
          ))}
        </div>
      )}
    </section>
  );
}

export function Retry() {
  return <button type="button" className="text-link" onClick={() => window.location.reload()}>Muat ulang</button>;
}
