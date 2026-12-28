
import Link from "next/link";

export const metadata = {
  title: "Halaman Tidak Ditemukan | SMK Mutusuka",
};

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-[#FAF9F6] px-6 py-20">
      <div className="w-full max-w-2xl text-center">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-800">
          SMK Muhammadiyah 1 Surakarta
        </p>

        <h1 className="mt-8 text-8xl font-extrabold tracking-tight text-[#064E3B] md:text-9xl">
          404
        </h1>

        <h2 className="mt-6 text-2xl font-bold text-[#111827] md:text-3xl">
          Halaman Tidak Ditemukan
        </h2>

        <p className="mx-auto mt-4 max-w-md text-base leading-8 text-[#4B5563]">
          Maaf, halaman yang Anda cari tidak tersedia atau
          alamat yang dimasukkan mungkin sudah berubah.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-full bg-[#065F46] px-7 py-2.5 font-semibold text-white transition hover:bg-[#064E3B]"
          >
            Kembali ke Beranda
          </Link>

          <Link
            href="/profil"
            className="inline-flex min-h-[44px] items-center rounded-full border border-emerald-800 px-7 py-2.5 font-semibold text-emerald-900 transition hover:bg-emerald-50"
          >
            Lihat Profil Sekolah
          </Link>
        </div>
      </div>
    </main>
  );
}
