
import { Suspense } from "react";
import Link from "next/link";
import Loading from "../loading";
import { read, tanggal } from "../data";

export const metadata = {
  title: "Berita dan Informasi | SMK Mutusuka",
};

type Berita = {
  id: number;
  judul: string;
  slug: string;
  ringkasan: string;
  isi: string;
  gambar_sampul: string | null;
  tanggal_terbit: string;
  status_terbit: string;
};

type BeritaResponse = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Berita[];
};

type Props = {
  searchParams: Promise<{
    page?: string;
    q?: string;
  }>;
};

export default function BeritaPage({ searchParams }: Props) {
  return (
    <Suspense fallback={<Loading />}>
      <BeritaContent searchParams={searchParams} />
    </Suspense>
  );
}

async function BeritaContent({ searchParams }: Props) {
  const params = await searchParams;

  const keyword = (params.q ?? "").trim();
  const requestedPage = Number(params.page ?? "1");
  const page =
    Number.isInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;

  const query = new URLSearchParams({
    page: String(page),
  });

  if (keyword) {
    query.set("search", keyword);
  }

  const berita = await read<BeritaResponse>(
    `berita/?${query.toString()}`,
  );

  const totalPages = berita
    ? Math.ceil(berita.count / 6)
    : 0;

  function pageUrl(nextPage: number) {
    const url = new URLSearchParams();

    url.set("page", String(nextPage));

    if (keyword) {
      url.set("q", keyword);
    }

    return `/berita?${url.toString()}`;
  }

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#111827]">
      <section className="bg-[#064E3B] px-6 py-20 text-white md:px-12 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-200">
            Informasi Sekolah
          </p>

          <h1 className="text-4xl font-bold md:text-6xl">
            Berita dan Informasi
          </h1>

          <p className="mt-6 max-w-2xl leading-8 text-emerald-50">
            Ikuti perkembangan, kegiatan, prestasi, dan berbagai
            informasi terbaru dari SMK Muhammadiyah 1 Surakarta.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-12">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-emerald-800">
              Kabar terbaru
            </p>

            <h2 className="text-3xl font-bold">
              Jelajahi Berita Sekolah
            </h2>
          </div>

          <form
            action="/berita"
            method="GET"
            className="flex w-full max-w-lg gap-2"
          >
            <input
              type="search"
              name="q"
              defaultValue={keyword}
              placeholder="Cari berita sekolah..."
              aria-label="Cari berita"
              className="min-w-0 flex-1 rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
            />

            <button
              type="submit"
              className="rounded-xl bg-[#065F46] px-6 py-3 font-semibold text-white transition hover:bg-[#064E3B]"
            >
              Cari
            </button>
          </form>
        </div>

        {berita === null ? (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-8">
            <h3 className="font-bold text-amber-900">
              Berita belum dapat dimuat
            </h3>
            <p className="mt-2 text-sm leading-7 text-amber-800">
              Server belum dapat dihubungi. Silakan coba kembali
              ketika layanan API sudah tersedia.
            </p>
          </div>
        ) : berita.results.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center">
            <h3 className="text-xl font-bold">
              Berita tidak ditemukan
            </h3>

            <p className="mt-3 text-sm text-gray-500">
              {keyword
                ? `Tidak ada berita yang cocok dengan "${keyword}".`
                : "Belum ada berita yang diterbitkan."}
            </p>

            {keyword && (
              <Link
                href="/berita"
                className="mt-6 inline-block rounded-full bg-[#065F46] px-6 py-3 font-semibold text-white"
              >
                Reset pencarian
              </Link>
            )}
          </div>
        ) : (
          <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-gray-500">
                {keyword
                  ? `Hasil pencarian: "${keyword}"`
                  : "Berita terbaru sekolah"}
              </p>

              <p className="text-sm text-gray-500">
                {berita.count} berita ditemukan
              </p>
            </div>

            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {berita.results.map((item) => (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-xl"
                >
                  {item.gambar_sampul ? (
                    <div
                      role="img"
                      aria-label={`Sampul ${item.judul}`}
                      className="h-52 bg-cover bg-center"
                      style={{
                        backgroundImage: `url("${item.gambar_sampul}")`,
                      }}
                    />
                  ) : (
                    <div className="flex h-52 items-center justify-center bg-[#E8F0EA]">
                      <span className="text-5xl font-bold text-emerald-800/30">
                        SMK
                      </span>
                    </div>
                  )}

                  <div className="p-6">
                    <p className="text-xs font-medium text-gray-500">
                      {tanggal(item.tanggal_terbit)}
                    </p>

                    <h3 className="mt-3 text-xl font-bold leading-snug">
                      {item.judul}
                    </h3>

                    <p className="mt-3 line-clamp-3 text-sm leading-7 text-[#4B5563]">
                      {item.ringkasan}
                    </p>

                    <Link
                      href={`/berita/${item.slug}`}
                      className="mt-6 inline-flex items-center gap-2 border-t border-gray-100 pt-4 text-sm font-semibold text-emerald-800 hover:text-emerald-600"
                    >
                      Baca selengkapnya
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {totalPages > 1 && (
              <nav
                aria-label="Navigasi halaman berita"
                className="mt-12 flex flex-wrap items-center justify-center gap-3"
              >
                {page > 1 && (
                  <Link
                    href={pageUrl(page - 1)}
                    className="rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-semibold hover:border-emerald-700"
                  >
                    ← Sebelumnya
                  </Link>
                )}

                <span className="rounded-xl bg-[#064E3B] px-5 py-3 text-sm font-semibold text-white">
                  Halaman {page} dari {totalPages}
                </span>

                {page < totalPages && (
                  <Link
                    href={pageUrl(page + 1)}
                    className="rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-semibold hover:border-emerald-700"
                  >
                    Selanjutnya →
                  </Link>
                )}
              </nav>
            )}
          </>
        )}
      </section>
    </main>
  );
}
