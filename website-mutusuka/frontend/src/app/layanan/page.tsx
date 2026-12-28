
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import Loading from "../loading";
import { read } from "../data";

export const metadata = {
  title: "Layanan dan Program | SMK Mutusuka",
};

type Layanan = {
  id: number;
  nama: string;
  slug: string;
  kategori: "jurusan" | "ekstrakurikuler" | "unit_produksi";
  kategori_label: string;
  ringkasan: string;
  deskripsi: string;
  gambar: string | null;
  urutan: number;
};

const kategoriLayanan = [
  {
    id: "jurusan",
    nomor: "01",
    judul: "Program Keahlian",
    deskripsi:
      "Pilihan program keahlian untuk membangun keterampilan dan kompetensi profesional.",
  },
  {
    id: "unit_produksi",
    nomor: "02",
    judul: "Teaching Factory",
    deskripsi:
      "Pembelajaran berbasis praktik melalui unit produksi dan pengalaman kerja nyata.",
  },
  {
    id: "ekstrakurikuler",
    nomor: "03",
    judul: "Ekstrakurikuler",
    deskripsi:
      "Kegiatan pengembangan minat, bakat, karakter, dan kemampuan peserta didik.",
  },
] as const;

export default function LayananPage() {
  return (
    <Suspense fallback={<Loading />}>
      <LayananContent />
    </Suspense>
  );
}

async function LayananContent() {
  const layanan = await read<Layanan[]>("layanan/");

  const data = [...(layanan ?? [])].sort(
    (a, b) => a.urutan - b.urutan,
  );

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#111827]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#064E3B] px-6 py-20 text-white md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-200">
            SMK Muhammadiyah 1 Surakarta
          </p>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            Layanan dan Program Unggulan Sekolah
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-emerald-50 md:text-lg">
            Kenali program keahlian, kegiatan ekstrakurikuler,
            dan unit produksi yang mendukung pengembangan
            kompetensi serta potensi peserta didik.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            {kategoriLayanan.map((kategori) => (
              <a
                key={kategori.id}
                href={`#${kategori.id}`}
                className="inline-flex min-h-[44px] items-center rounded-full border border-white/30 px-5 py-2.5 text-sm font-medium transition hover:bg-white hover:text-[#064E3B]"
              >
                {kategori.judul}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Daftar kategori */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-12 md:py-20">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-emerald-800">
            Jelajahi layanan
          </p>

          <h2 className="text-3xl font-bold leading-tight md:text-4xl">
            Temukan program yang sesuai dengan minat dan bakat Anda.
          </h2>

          <p className="mt-4 leading-8 text-[#4B5563]">
            Setiap program dirancang untuk mendukung pembelajaran
            yang aplikatif, pengembangan keterampilan, dan
            pembentukan karakter peserta didik.
          </p>
        </div>

        {layanan === null ? (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-7">
            <h3 className="font-bold text-amber-900">
              Data layanan belum dapat dimuat
            </h3>
            <p className="mt-2 text-sm leading-7 text-amber-800">
              Koneksi ke server belum tersedia. Silakan coba
              kembali setelah layanan API aktif.
            </p>
          </div>
        ) : data.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
            <h3 className="text-lg font-bold">
              Belum ada layanan tersedia
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Informasi layanan sekolah akan ditampilkan di sini.
            </p>
          </div>
        ) : (
          <div className="space-y-16">
            {kategoriLayanan.map((kategori) => {
              const items = data.filter(
                (item) => item.kategori === kategori.id,
              );

              if (items.length === 0) return null;

              return (
                <section
                  key={kategori.id}
                  id={kategori.id}
                  className="scroll-mt-24"
                >
                  <div className="mb-7 flex flex-col gap-3 border-b border-gray-200 pb-5 md:flex-row md:items-end md:justify-between">
                    <div>
                      <p className="mb-2 text-sm font-semibold text-emerald-800">
                        {kategori.nomor} / LAYANAN SEKOLAH
                      </p>

                      <h3 className="text-2xl font-bold md:text-3xl">
                        {kategori.judul}
                      </h3>

                      <p className="mt-2 max-w-xl text-sm leading-7 text-[#4B5563]">
                        {kategori.deskripsi}
                      </p>
                    </div>

                    <span className="text-sm text-gray-500">
                      {items.length} program
                    </span>
                  </div>

                  {kategori.id === "ekstrakurikuler" ? (
                    <div className="grid gap-4 md:grid-cols-2">
                      {items.map((item, idx) => (
                        <Link
                          key={item.id}
                          href={`/layanan/${item.slug}`}
                          className={`group flex flex-col justify-between gap-4 rounded-xl border border-gray-200 bg-white p-6 transition hover:border-emerald-700/50 hover:bg-emerald-50/30 ${
                            items.length % 2 === 1 && idx === items.length - 1
                              ? "md:col-span-2"
                              : ""
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-3">
                              <span className="font-mono text-sm font-bold text-emerald-800">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                                {item.kategori_label}
                              </span>
                            </div>

                            <h4 className="mt-3 text-xl font-bold transition group-hover:text-emerald-800">
                              {item.nama}
                            </h4>

                            <p className="mt-2 text-sm leading-7 text-[#4B5563]">
                              {item.ringkasan}
                            </p>
                          </div>

                          <div className="flex min-h-[44px] items-center justify-between border-t border-gray-100 pt-2">
                            <span className="text-sm font-semibold text-emerald-800">
                              Lihat detail
                            </span>
                            <span
                              aria-hidden="true"
                              className="text-lg transition group-hover:translate-x-1"
                            >
                              →
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="grid gap-6 md:grid-cols-2">
                      {items.map((item) => (
                        <Link
                          key={item.id}
                          href={`/layanan/${item.slug}`}
                          className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-emerald-700/40 hover:shadow-xl"
                        >
                          {item.gambar ? (
                            <Image
                              unoptimized
                              src={item.gambar}
                              alt={`Ilustrasi ${item.nama}`}
                              width={1200}
                              height={630}
                              loading="lazy"
                              className="aspect-[1200/630] w-full bg-[#064E3B] object-cover"
                            />
                          ) : (
                            <div className="flex aspect-[1200/630] items-center justify-center bg-[#E8F0EA]">
                              <span className="text-5xl font-bold text-emerald-800/30">
                                {item.nama.charAt(0)}
                              </span>
                            </div>
                          )}

                          <div className="p-6">
                            <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                              {item.kategori_label}
                            </span>

                            <h4 className="mt-4 text-xl font-bold transition group-hover:text-emerald-800">
                              {item.nama}
                            </h4>

                            <p className="mt-3 line-clamp-3 text-sm leading-7 text-[#4B5563]">
                              {item.ringkasan}
                            </p>

                            <div className="mt-6 flex min-h-[44px] items-center justify-between border-t border-gray-100 pt-2">
                              <span className="text-sm font-semibold text-emerald-800">
                                Lihat detail
                              </span>

                              <span
                                aria-hidden="true"
                                className="text-xl transition group-hover:translate-x-1"
                              >
                                →
                              </span>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
