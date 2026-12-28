
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import Loading from "../../loading";
import { ApiError, apiFetch } from "../../../lib/api";
import { tanggal } from "../../data";

export const metadata = {
  title: "Detail Berita | SMK Mutusuka",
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

type Props = {
  params: Promise<{ slug: string }>;
};

export default function DetailBeritaPage({ params }: Props) {
  return (
    <Suspense fallback={<Loading />}>
      <DetailBeritaContent params={params} />
    </Suspense>
  );
}

async function DetailBeritaContent({ params }: Props) {
  await connection();
  const { slug } = await params;

  let berita: Berita;

  try {
    berita = await apiFetch<Berita>(
      `/api/berita/${encodeURIComponent(slug)}/`,
    );
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }

    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#FAF9F6] px-6">
        <div className="max-w-lg text-center">
          <h1 className="text-2xl font-bold text-[#064E3B]">
            Berita belum dapat dimuat
          </h1>
          <p className="mt-3 leading-7 text-[#4B5563]">
            Informasi berita belum dapat diakses. Silakan coba
            kembali setelah server tersedia.
          </p>
          <Link
            href="/berita"
            className="mt-6 inline-block rounded-full bg-[#065F46] px-6 py-3 font-semibold text-white"
          >
            Kembali ke Berita
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#111827]">
      <section className="bg-[#064E3B] px-6 py-16 text-white md:px-12 md:py-20">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/berita"
            className="mb-9 inline-flex min-h-[44px] items-center gap-2 text-sm text-emerald-100 hover:text-white"
          >
            ← Semua Berita
          </Link>

          <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-emerald-200">
            Informasi Sekolah
          </p>

          <h1 className="text-3xl font-bold leading-tight md:text-5xl">
            {berita.judul}
          </h1>

          <p className="mt-6 text-sm text-emerald-100">
            Diterbitkan pada {tanggal(berita.tanggal_terbit, true)}
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-6 py-14 md:px-12">
        {berita.gambar_sampul && (
          <Image
            unoptimized
            src={berita.gambar_sampul}
            alt={`Sampul berita: ${berita.judul}`}
            width={1200}
            height={630}
            loading="eager"
            fetchPriority="high"
            className="mb-10 aspect-[1200/630] w-full rounded-2xl border border-gray-200 bg-[#064E3B] object-cover"
          />
        )}

        <p className="mb-8 border-l-4 border-emerald-700 pl-5 text-lg font-medium leading-8 text-gray-600">
          {berita.ringkasan}
        </p>

        <div className="whitespace-pre-line text-base leading-8 text-[#374151]">
          {berita.isi}
        </div>

        <div className="mt-12 border-t border-gray-200 pt-8">
          <Link
            href="/berita"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#065F46] px-7 py-3 font-semibold text-white hover:bg-[#064E3B]"
          >
            ← Kembali ke Daftar Berita
          </Link>
        </div>
      </article>
    </main>
  );
}
