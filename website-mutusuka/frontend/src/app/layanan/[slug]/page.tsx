
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import Loading from "../../loading";
import { ApiError, apiFetch } from "../../../lib/api";

export const metadata = {
  title: "Detail Layanan | SMK Mutusuka",
};

type Layanan = {
  id: number;
  nama: string;
  slug: string;
  kategori: string;
  kategori_label: string;
  ringkasan: string;
  deskripsi: string;
  gambar: string | null;
  urutan: number;
};

type Props = {
  params: Promise<{ slug: string }>;
};

export default function DetailLayananPage({ params }: Props) {
  return (
    <Suspense fallback={<Loading />}>
      <DetailLayananContent params={params} />
    </Suspense>
  );
}

async function DetailLayananContent({ params }: Props) {
  await connection();
  const { slug } = await params;

  let layanan: Layanan;

  try {
    layanan = await apiFetch<Layanan>(
      `/api/layanan/${encodeURIComponent(slug)}/`,
    );
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }

    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#FAF9F6] px-6">
        <div className="max-w-lg text-center">
          <h1 className="text-2xl font-bold text-[#064E3B]">
            Layanan belum dapat dimuat
          </h1>
          <p className="mt-3 leading-7 text-[#4B5563]">
            Informasi layanan belum dapat diakses. Silakan coba
            kembali setelah server tersedia.
          </p>
          <Link
            href="/layanan"
            className="mt-6 inline-block rounded-full bg-[#065F46] px-6 py-3 font-semibold text-white hover:bg-[#064E3B]"
          >
            Kembali ke Layanan
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#111827]">
      <section className="bg-[#064E3B] px-6 py-16 text-white md:px-12 md:py-20">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/layanan"
            className="mb-8 inline-flex min-h-[44px] items-center gap-2 text-sm text-emerald-100 hover:text-white"
          >
            <span aria-hidden="true">←</span>
            Semua Layanan
          </Link>

          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-emerald-200">
            {layanan.kategori_label}
          </p>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
            {layanan.nama}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-emerald-50">
            {layanan.ringkasan}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16 md:px-12">
        {layanan.gambar && (
          <Image
            unoptimized
            src={layanan.gambar}
            alt={`Ilustrasi ${layanan.nama}`}
            width={1200}
            height={630}
            loading="eager"
            fetchPriority="high"
            className="mb-12 aspect-[1200/630] w-full rounded-2xl border border-gray-200 bg-[#064E3B] object-cover"
          />
        )}

        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-emerald-800">
            Mengenal Program
          </p>

          <h2 className="text-3xl font-bold">
            Tentang {layanan.nama}
          </h2>

          <div className="mt-6 whitespace-pre-line text-base leading-8 text-[#4B5563]">
            {layanan.deskripsi}
          </div>

          <div className="mt-12 border-t border-gray-200 pt-8">
            <Link
              href="/layanan"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#065F46] px-7 py-3 font-semibold text-white transition hover:bg-[#064E3B]"
            >
              <span aria-hidden="true">←</span>
              Kembali ke Daftar Layanan
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
