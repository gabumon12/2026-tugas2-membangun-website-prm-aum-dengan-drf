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
  const [index, set] = useState(0),
    [missing, hide] = useState(false);
  const items = [
    ["Visi", "Visi sekolah", p.visi, "/profil", "Baca profil"],
    [
      "4 Jurusan",
      "Program keahlian",
      programs.map((x) => x.nama).join(", "),
      "#jurusan",
      "Bandingkan jurusan",
    ],
    [
      "TeFa",
      "Teaching Factory",
      "Siswa belajar melayani pelanggan dan menangani pekerjaan bengkel di Bengkel Enduro.",
      "#tefa",
      "Lihat bengkel",
    ],
    [
      "SPMB",
      "Penerimaan murid baru",
      "Hubungi sekolah untuk jadwal, persyaratan dan alur pendaftaran.",
      "tel:+6285113634442",
      "Hubungi sekolah",
    ],
  ];
  const [, title, desc, url, label] = items[index];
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
            {p.status_sekolah} | NPSN {p.npsn} | Akreditasi {p.akreditasi}
          </p>
          <h1 className="hero-title">{p.nama}</h1>
          <p className="hero-desc">{p.tentang}</p>
          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-light"
              onClick={() => {
                set(3);
                document
                  .getElementById("sorotan")
                  ?.scrollIntoView({ block: "center" });
              }}
            >
              Informasi SPMB
            </button>
            <a className="btn btn-outline-light" href="/profil">
              Profil Sekolah
            </a>
          </div>
        </div>
        <div id="sorotan" className="hero-switcher">
          <div className="switcher-tabs">
            {items.map(([name], i) => (
              <button
                type="button"
                key={name}
                className="switcher-tab"
                aria-pressed={index === i}
                onClick={() => set(i)}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="switcher-panel" aria-live="polite">
            <h2 className="switcher-panel-title">{title}</h2>
            <p className="switcher-panel-text">{desc}</p>
            <a className="btn btn-outline-light" href={url}>
              {label}
            </a>
          </div>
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
  return (
    <section id="sarana" className="section school-width">
      <h2 className="section-title">Sarana dan Prasarana</h2>
      <label htmlFor="cari-fasilitas">
        Cari fasilitas
        <input
          id="cari-fasilitas"
          name="cari_fasilitas"
          type="search"
          placeholder="Misalnya, bengkel"
          value={q}
          onChange={(e) => search(e.target.value)}
        />
      </label>
      <div className="facility-grid">
        {[rooms, shops].map((group, i) => {
          const filtered = group.filter((x) =>
            x.toLowerCase().includes(q.trim().toLowerCase()),
          );
          return (
            <div key={i}>
              <h3>
                {i ? "Bengkel, TeFa dan Unit Produksi" : "Gedung dan ruang"} (
                {filtered.length})
              </h3>
              {!filtered.length && (
                <p>{group.length ? "Tidak ada hasil." : "Belum tersedia."}</p>
              )}
              {filtered.map((x) => (
                <details key={x}>
                  <summary>{x}</summary>
                  <p>
                    {[...gedungData, ...bengkelData].find((y) => y.nama === x)
                      ?.info || "Rincian belum tersedia."}
                  </p>
                </details>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function Retry() {
  return <button type="button" className="text-link" onClick={() => window.location.reload()}>Muat ulang</button>;
}
