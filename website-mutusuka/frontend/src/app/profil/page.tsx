import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import Loading from "../loading";
import { profil, read } from "../data";
import { Facilities } from "../interactive";
import "../public.css";

export const metadata = { title: "Profil | SMK Mutusuka" };

type Person = {
  id: number;
  nama: string;
  jabatan: string;
  periode: string;
  foto?: string | null;
};

function getInitials(name: string): string {
  const clean = name.split(",")[0]?.trim() || name;
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "SM";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function splitAchievement(line: string): { nama: string; capaian: string; juaraSatu: boolean } {
  const colonIdx = line.indexOf(":");
  if (colonIdx === -1) {
    return {
      nama: line,
      capaian: "",
      juaraSatu: /juara\s*1/i.test(line),
    };
  }
  const nama = line.slice(0, colonIdx).trim();
  const capaian = line.slice(colonIdx + 1).trim();
  return {
    nama,
    capaian,
    juaraSatu: /juara\s*1/i.test(capaian),
  };
}

export default function Profile() {
  return (
    <Suspense fallback={<Loading />}>
      <ProfileContent />
    </Suspense>
  );
}

async function ProfileContent() {
  const [{ info: p, offline }, staff] = await Promise.all([
    profil(),
    read<Person[]>("pengurus/"),
  ]);

  const sejarahParagraphs = (p.sejarah || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const isRkjmHistory =
    sejarahParagraphs.length === 2 && p.sejarah.includes("1963");

  const sejarahLabels = isRkjmHistory
    ? [
        { periode: "1963 - 1979", judul: "Pendirian STM Muhammadiyah" },
        { periode: "1992 - 2009", judul: "Transformasi SMK dan Identitas Resmi" },
      ]
    : sejarahParagraphs.map((_, idx) => ({
        periode: `Bagian ${String(idx + 1).padStart(2, "0")}`,
        judul: "Catatan Sejarah Sekolah",
      }));

  const prestasiItems = (p.prestasi_catatan || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map(splitAchievement);

  const misiItems = p.misi_list?.length
    ? p.misi_list
    : (p.misi || "")
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);

  const quickFacts = [
    { nilai: "1963", label: "Tahun Berdiri", sub: "1 Januari 1963", gold: false },
    { nilai: "288", label: "Peserta Didik", sub: "RKJM TP 2024/2025", gold: false },
    { nilai: "29 / 12", label: "Pendidik & Tendik", sub: "29 Guru · 12 Tendik", gold: false },
    { nilai: p.akreditasi, label: "Akreditasi", sub: "Amat Baik · SMK PK", gold: true },
  ];

  return (
    <main className="mutu">
      {/* 1. Hero Identitas + Strip 4 Fakta (nimpa) */}
      <header className="profil-hero">
        <div className="school-width profil-hero-inner">
          <Link href="/" className="profil-back">
            ← Beranda
          </Link>
          <p className="profil-hero-kicker">
            {p.status_sekolah} · NPSN {p.npsn} · Akreditasi {p.akreditasi}
          </p>
          <h1 className="profil-hero-title">Profil {p.nama}</h1>
          <p className="profil-hero-sub">
            {p.organisasi_induk} · NSS 324036102011 · Kurikulum Merdeka
          </p>
        </div>
      </header>

      <div className="school-width profil-facts-wrap">
        <div className="profil-facts-strip">
          {quickFacts.map((fact) => (
            <div
              key={fact.label}
              className={
                fact.gold ? "profil-fact profil-fact-gold" : "profil-fact"
              }
            >
              <span className="profil-fact-value">{fact.nilai}</span>
              <span className="profil-fact-label">{fact.label}</span>
              <span className="profil-fact-sub">{fact.sub}</span>
            </div>
          ))}
        </div>
        {offline && (
          <small className="note">
            Profil terbaru belum dapat dimuat. Data acuan proyek ditampilkan.{" "}
            <a href="/profil">Coba lagi</a>
          </small>
        )}
      </div>

      {/* 2. Visi, Tentang & 6 Misi (Editorial Asymmetric Split) */}
      <section className="section school-width">
        <div className="profil-split">
          <div className="profil-visi-col">
            <p className="profil-section-kicker">Visi Sekolah</p>
            <blockquote className="profil-visi-quote">
              {p.visi}
            </blockquote>
            <p className="profil-tentang">{p.tentang}</p>
            <p className="profil-addr">{p.alamat}</p>
          </div>

          <div className="profil-misi-col">
            <p className="profil-section-kicker">Arah Pendidikan</p>
            <h2 className="section-title">Misi Sekolah</h2>
            {misiItems.length ? (
              <ol className="misi-list">
                {misiItems.map((item, idx) => (
                  <li key={idx} className="misi-item">
                    <span className="misi-num">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="misi-text">{item}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p>Data misi belum tersedia.</p>
            )}
          </div>
        </div>
      </section>

      {/* 3. Sejarah Sekolah (Paper Band + Timeline Rows) */}
      <section className="profil-band-paper">
        <div className="school-width section">
          <div className="section-head">
            <div>
              <p className="profil-section-kicker">Rekam Jejak</p>
              <h2 className="section-title">Sejarah Sekolah</h2>
              <p className="section-sub">
                Perjalanan institusi sejak 1963 hingga penetapan NPSN {p.npsn}.
              </p>
            </div>
          </div>

          {sejarahParagraphs.length ? (
            <div className="sejarah-list">
              {sejarahParagraphs.map((paragraph, idx) => (
                <article key={idx} className="sejarah-phase">
                  <div className="sejarah-meta">
                    <span className="sejarah-period">
                      {sejarahLabels[idx].periode}
                    </span>
                    <h3 className="sejarah-title">
                      {sejarahLabels[idx].judul}
                    </h3>
                  </div>
                  <p className="sejarah-body">{paragraph}</p>
                </article>
              ))}
            </div>
          ) : (
            <p>Catatan sejarah sekolah belum tersedia.</p>
          )}
        </div>
      </section>

      {/* 4. Prestasi Siswa (Deep Emerald Contrast Band) */}
      <section className="prestasi-band">
        <div className="school-width">
          <div className="section-head">
            <div>
              <p className="prestasi-kicker">Capaian Peserta Didik</p>
              <h2 className="section-title">Prestasi Sekolah</h2>
              <p className="prestasi-sub">
                Catatan prestasi terverifikasi dari pihak {p.nama}.
              </p>
            </div>
          </div>

          {prestasiItems.length ? (
            <ul className="prestasi-list">
              {prestasiItems.map((item, idx) => (
                <li
                  key={idx}
                  className={
                    item.juaraSatu
                      ? "prestasi-item prestasi-item-top"
                      : "prestasi-item"
                  }
                >
                  <span className="prestasi-num">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="prestasi-content">
                    <p className="prestasi-name">{item.nama}</p>
                    {item.capaian && (
                      <p className="prestasi-detail">{item.capaian}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="prestasi-sub">Data prestasi belum tersedia.</p>
          )}
        </div>
      </section>

      {/* 5. Sarana & Prasarana Interaktif */}
      <Facilities rooms={p.sarana_gedung} shops={p.sarana_praktik} />

      {/* 6. Pimpinan & Pengurus Sekolah + CTA Penutup */}
      <section className="profil-band-paper">
        <div className="school-width section">
          <div className="section-head">
            <div>
              <p className="profil-section-kicker">Kepemimpinan</p>
              <h2 className="section-title">Pimpinan dan Pengurus</h2>
            </div>
          </div>

          {staff?.length ? (
            <div className="pengurus-grid">
              {staff.map((x) => (
                <article className="pengurus-card" key={x.id}>
                  {x.foto ? (
                    <Image
                      unoptimized
                      src={x.foto}
                      alt={`Foto ${x.nama}`}
                      width={72}
                      height={72}
                      className="pengurus-avatar-img"
                    />
                  ) : (
                    <div className="pengurus-monogram" aria-hidden="true">
                      {getInitials(x.nama)}
                    </div>
                  )}
                  <div className="pengurus-body">
                    <h3 className="pengurus-name">{x.nama}</h3>
                    <p className="pengurus-role">
                      {x.jabatan} · Periode {x.periode}
                    </p>
                    {!x.foto && (
                      <p className="pengurus-note">
                        Foto resmi belum ditampilkan (menunggu izin tertulis sekolah).
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : staff ? (
            <p>Data pengurus belum tersedia.</p>
          ) : (
            <p>
              Data pengurus belum dapat dimuat.{" "}
              <a className="text-link" href="/profil">
                Coba lagi
              </a>
            </p>
          )}

          <div className="profil-cta-bar">
            <div>
              <h3 className="profil-cta-title">
                Ingin mengenal program keahlian dan fasilitas kami?
              </h3>
              <p className="profil-cta-sub">
                Lihat 4 jurusan teknik, Teaching Factory, dan 7 ekstrakurikuler, atau hubungi ruang SPMB.
              </p>
            </div>
            <div className="profil-cta-actions">
              <Link href="/layanan" className="btn btn-primary">
                Lihat Program Keahlian
              </Link>
              <Link href="/kontak" className="btn btn-secondary">
                Hubungi Sekolah
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
