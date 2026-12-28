import { Suspense } from "react";
import Loading from "../loading";
import Link from "next/link";
import { profil, read } from "../data";
import { Facilities } from "../interactive";
import "../public.css";
export const metadata = { title: "Profil | SMK Mutusuka" };
type Person = { id: number; nama: string; jabatan: string; periode: string };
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
  return (
    <main className="mutu">
      <header className="page-header">
        <div className="school-width">
          <Link href="/" className="text-link">
            Beranda
          </Link>
          <h1 className="page-title">Profil {p.nama}</h1>
          <p>
            {p.status_sekolah} · NPSN {p.npsn} · Akreditasi {p.akreditasi}
          </p>
          <p>{p.organisasi_induk}</p>
        </div>
      </header>
      <section className="section school-width">
        {offline && (
          <small className="note">
            Profil terbaru belum dapat dimuat. Data acuan proyek ditampilkan.{" "}
            <a href="/profil">Coba lagi</a>
          </small>
        )}
        <p>{p.tentang}</p>
        <div className="visi-quote">
          <h2 className="visi-label">Visi</h2>
          <p className="visi-text">{p.visi}</p>
          <p className="visi-addr">{p.alamat}</p>
        </div>
        <div className="notice-grid">
          <div className="empty-notice">
            <h2 className="empty-notice-title">Misi</h2>
            {p.misi_list?.length ? (
              <ol style={{ paddingLeft: "1.25rem", listStyleType: "decimal", display: "grid", gap: "0.35rem" }}>
                {p.misi_list.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ol>
            ) : (
              <p style={{ whiteSpace: "pre-line" }}>
                {p.misi || "Belum tersedia"}
              </p>
            )}
          </div>
          <div className="empty-notice">
            <h2 className="empty-notice-title">Sejarah</h2>
            <p style={{ whiteSpace: "pre-line" }}>
              {p.sejarah || "Belum tersedia"}
            </p>
          </div>
          <div className="empty-notice">
            <h2 className="empty-notice-title">Prestasi</h2>
            {(p.prestasi_catatan || "").split("\n").filter((x) => x.trim()).length > 1 ? (
              <ul style={{ paddingLeft: "1.25rem", listStyleType: "disc", display: "grid", gap: "0.35rem" }}>
                {(p.prestasi_catatan || "")
                  .split("\n")
                  .map((x) => x.trim())
                  .filter(Boolean)
                  .map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
              </ul>
            ) : (
              <p style={{ whiteSpace: "pre-line" }}>
                {p.prestasi_catatan || "Belum tersedia"}
              </p>
            )}
          </div>
        </div>
      </section>
      <Facilities rooms={p.sarana_gedung} shops={p.sarana_praktik} />
      <section className="school-width section">
        <h2 className="section-title">Pengurus</h2>
        {staff?.length ? (
          staff.map((x) => (
            <article className="berita-row" key={x.id}>
              <h3>{x.nama}</h3>
              <p>
                {x.jabatan} · {x.periode}
              </p>
            </article>
          ))
        ) : staff ? (
          "Data pengurus belum tersedia."
        ) : (
          <p>
            Data pengurus belum dapat dimuat.{" "}
            <a className="text-link" href="/profil">
              Coba lagi
            </a>
          </p>
        )}
      </section>
    </main>
  );
}
