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
          {[
            ["Misi", p.misi_list?.length ? p.misi_list.join("\n") : p.misi],
            ["Sejarah", p.sejarah],
            ["Prestasi", p.prestasi_catatan],
          ].map(([name, value]) => (
            <div className="empty-notice" key={name}>
              <h2 className="empty-notice-title">{name}</h2>
              <p style={{ whiteSpace: "pre-line" }}>
                {value || "Belum tersedia"}
              </p>
            </div>
          ))}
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
