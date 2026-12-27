import { apiFetch } from "../lib/api";
import { connection } from "next/server";
import { gedungData, bengkelData } from "./school";
export const dasar = {
  nama: "SMK Muhammadiyah 1 Surakarta",
  npsn: "20328105",
  akreditasi: "A",
  status_sekolah: "SMK Program Keunggulan",
  organisasi_induk: "PDM Kota Surakarta",
  alamat:
    "Jl. Kahayan 1 No.1, Joyotakan, Serengan, Surakarta, Jawa Tengah 57157",
  tentang:
    "Pendidikan kejuruan teknik berlandaskan nilai keislaman dan Kemuhammadiyahan di Joyotakan, Surakarta, di bawah naungan PDM Kota Surakarta.",
  visi: "Berakhlak mulia, Profesional, dan berwawasan global",
  misi: "Belum tersedia",
  misi_list: [] as string[],
  sejarah: "Belum tersedia",
  prestasi_catatan: "Prestasi tiga tahun terakhir belum tersedia.",
  sarana_gedung: gedungData.map((x) => x.nama),
  sarana_praktik: bengkelData.map((x) => x.nama),
  angka_penting: [
    { nilai: "A", label: "Akreditasi" },
    { nilai: "4", label: "Program Keahlian" },
    { nilai: "7", label: "Ekstrakurikuler" },
  ],
  gambar_hero:
    "/images/mutusuka-hero.png",
};
export async function read<T>(path: string): Promise<T | null> {
  await connection();
  try {
    return await apiFetch<T>("/api/" + path, {
      cache: "no-store",
      signal: AbortSignal.timeout(4500),
    });
  } catch {
    return null;
  }
}
export async function profil() {
  const p = await read<Partial<typeof dasar>>("profil/");
  return {
    offline: !p?.nama,
    info: {
      ...dasar,
      ...p,
      gambar_hero: p?.gambar_hero || dasar.gambar_hero,
      angka_penting:
        p?.angka_penting?.length === 3 ? p.angka_penting : dasar.angka_penting,
    },
  };
}
export function tanggal(value: string, time = false) {
  return (
    new Date(value).toLocaleString("id-ID", {
      dateStyle: "long",
      timeStyle: time ? "short" : undefined,
      timeZone: "Asia/Jakarta",
    }) + (time ? " WIB" : "")
  );
}
