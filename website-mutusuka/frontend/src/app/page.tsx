import { Suspense } from "react";
import Loading from "./loading";
import {Retry} from "./interactive";
import { Hero, Programs, type Service } from "./interactive";
import { read, profil, tanggal } from "./data";
import "./public.css";
type News = {
  results: {
    judul: string;
    slug: string;
    ringkasan: string;
    tanggal_terbit: string;
  }[];
};
type Agenda = {
  id: number;
  nama_kegiatan: string;
  tempat: string;
  waktu_mulai: string;
};
export default function Home() {
  return (
    <Suspense fallback={<Loading />}>
      <HomeContent />
    </Suspense>
  );
}

async function HomeContent() {
  const [{ info: p, offline }, services, news, agenda] = await Promise.all([
    profil(),
    read<Service[]>("layanan/"),
    read<News>("berita/"),
    read<Agenda[]>("agenda/?waktu=akan-datang"),
  ]);
  return (
    <main className="mutu">
      <Hero p={p} />
      <div className="school-width stats-overlap-wrap">
        <div className="stats-strip">
          {p.angka_penting.map((x, i) => (
            <a
              className={"stat-cell " + (!i ? "stat-cell-gold" : "")}
              href={["/profil", "#jurusan", "#ekskul"][i]}
              key={x.label}
            >
              <span className="stat-value">{x.nilai}</span>
              <span className="stat-label">{x.label}</span>
            </a>
          ))}
        </div>
        {(offline || !services?.length) && (
          <small className="note">
            Sebagian informasi sekolah menggunakan data acuan proyek.{" "}
            <Retry />
          </small>
        )}
      </div>
      <Programs services={services} />
      <section className="section school-width split-grid">
        <div>
          <h2 className="section-title">Berita Sekolah</h2>
          {news?.results?.length
            ? news.results.slice(0, 3).map((x) => (
                <article key={x.slug} className="berita-row">
                  <p className="berita-meta">{tanggal(x.tanggal_terbit)}</p>
                  <h3 className="berita-title">
                    <a href={"/berita/" + encodeURIComponent(x.slug)}>
                      {x.judul}
                    </a>
                  </h3>
                  <p className="berita-summary">{x.ringkasan}</p>
                </article>
              ))
            : news
              ? "Belum ada berita."
              : "Berita belum dapat dimuat."}
        </div>
        <div className="agenda-panel">
          <h2 className="section-title">Agenda Terdekat</h2>
          {agenda?.length
            ? agenda.slice(0, 3).map((x) => (
                <article key={x.id} className="agenda-item">
                  <p className="agenda-tag">{tanggal(x.waktu_mulai, true)}</p>
                  <h3 className="agenda-name">{x.nama_kegiatan}</h3>
                  <p className="agenda-loc">{x.tempat}</p>
                </article>
              ))
            : agenda
              ? "Belum ada agenda mendatang."
              : "Agenda belum dapat dimuat."}
        </div>
        {(!agenda || !news) && (
          <Retry />
        )}
      </section>
    </main>
  );
}
