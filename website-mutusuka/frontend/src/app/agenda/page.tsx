
import { Suspense } from "react";
import Link from "next/link";
import Loading from "../loading";
import { read, tanggal } from "../data";

export const metadata = {
  title: "Agenda Sekolah | SMK Mutusuka",
};

type Agenda = {
  id: number;
  nama_kegiatan: string;
  waktu_mulai: string;
  tempat: string;
  keterangan: string;
};

type Props = {
  searchParams: Promise<{
    waktu?: string;
  }>;
};

export default function AgendaPage({ searchParams }: Props) {
  return (
    <Suspense fallback={<Loading />}>
      <AgendaContent searchParams={searchParams} />
    </Suspense>
  );
}

async function AgendaContent({ searchParams }: Props) {
  const params = await searchParams;

  const waktu =
    params.waktu === "selesai" ? "selesai" : "akan-datang";

  const agenda = await read<Agenda[]>(
    `agenda/?waktu=${waktu}`,
  );

  const tabs = [
    {
      label: "Akan Datang",
      value: "akan-datang",
    },
    {
      label: "Sudah Terlaksana",
      value: "selesai",
    },
  ];

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#111827]">
      {/* Hero */}
      <section className="bg-[#064E3B] px-6 py-20 text-white md:px-12 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-200">
            Kalender Kegiatan Sekolah
          </p>

          <h1 className="text-4xl font-bold md:text-6xl">
            Agenda Sekolah
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-emerald-50 md:text-lg">
            Temukan informasi kegiatan, program, dan berbagai
            agenda SMK Muhammadiyah 1 Surakarta.
          </p>
        </div>
      </section>

      {/* Agenda */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-12 md:py-20">
        <div className="mb-10">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-emerald-800">
            Kegiatan sekolah
          </p>

          <h2 className="text-3xl font-bold">
            Jadwal dan Kegiatan
          </h2>

          <p className="mt-3 max-w-2xl leading-7 text-[#4B5563]">
            Lihat kegiatan yang akan datang maupun kegiatan
            yang telah dilaksanakan oleh sekolah.
          </p>
        </div>

        {/* Tabs */}
        <nav
          aria-label="Filter agenda"
          className="mb-10 flex flex-wrap gap-3 border-b border-gray-200 pb-5"
        >
          {tabs.map((tab) => {
            const active = waktu === tab.value;

            return (
              <Link
                key={tab.value}
                href={`/agenda?waktu=${tab.value}`}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-[44px] items-center rounded-full px-6 py-2.5 text-sm font-semibold transition ${
                  active
                    ? "bg-[#065F46] text-white"
                    : "border border-gray-300 bg-white text-gray-600 hover:border-emerald-700 hover:text-emerald-800"
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>

        {/* Daftar agenda */}
        {agenda === null ? (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-8">
            <h3 className="font-bold text-amber-900">
              Agenda belum dapat dimuat
            </h3>

            <p className="mt-2 text-sm leading-7 text-amber-800">
              Koneksi ke server belum tersedia. Silakan coba
              kembali setelah layanan API aktif.
            </p>
          </div>
        ) : agenda.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center">
            <h3 className="text-xl font-bold">
              {waktu === "akan-datang"
                ? "Belum ada agenda mendatang"
                : "Belum ada agenda yang selesai"}
            </h3>

            <p className="mt-3 text-sm text-[#4B5563]">
              Informasi kegiatan sekolah akan ditampilkan
              di halaman ini.
            </p>
          </div>
        ) : (
          <div
            className={
              agenda.length >= 3
                ? "grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                : agenda.length === 2
                  ? "grid gap-6 md:grid-cols-2"
                  : "grid max-w-2xl gap-6"
            }
          >
            {agenda.map((item) => {
              const date = new Date(item.waktu_mulai);

              return (
                <article
                  key={item.id}
                  className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg md:p-8"
                >
                  <div className="mb-6 flex items-center justify-between gap-3">
                    <span className="rounded-full bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-800">
                      {waktu === "akan-datang"
                        ? "Agenda mendatang"
                        : "Telah terlaksana"}
                    </span>

                    <span className="text-sm text-[#4B5563]">
                      {date.toLocaleDateString("id-ID", {
                        month: "long",
                        year: "numeric",
                        timeZone: "Asia/Jakarta",
                      })}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold leading-snug md:text-2xl">
                    {item.nama_kegiatan}
                  </h3>

                  <div className="mt-6 space-y-4 border-t border-gray-100 pt-5">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#4B5563]">
                        Waktu pelaksanaan
                      </p>

                      <p className="mt-1 text-sm font-medium text-gray-700">
                        {tanggal(item.waktu_mulai, true)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#4B5563]">
                        Lokasi
                      </p>

                      <p className="mt-1 text-sm font-medium text-gray-700">
                        {item.tempat}
                      </p>
                    </div>

                    {item.keterangan && (
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#4B5563]">
                          Keterangan
                        </p>

                        <p className="mt-1 text-sm leading-7 text-[#4B5563]">
                          {item.keterangan}
                        </p>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
