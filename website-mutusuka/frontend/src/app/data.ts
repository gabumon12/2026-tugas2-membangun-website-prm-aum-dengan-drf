import { apiFetch } from "../lib/api";
import { connection } from "next/server";
import { gedungData, bengkelData } from "./school";
export const dasar = {
  nama: "SMK Muhammadiyah 1 Surakarta",
  npsn: "20328105",
  akreditasi: "A",
  status_sekolah: "SMK Pusat Keunggulan",
  organisasi_induk: "PDM Kota Surakarta",
  alamat:
    "Jl. Kahayan 1 No.1, Joyotakan, Kec. Serengan, Kota Surakarta, Jawa Tengah 57157",
  tagline:
    "Mewujudkan Lulusan Berakhlak Mulia, Profesional, dan Berdaya Saing Global.",
  tentang:
    "SMK Muhammadiyah 1 Surakarta merupakan Amal Usaha Muhammadiyah bidang pendidikan di bawah naungan PDM Kota Surakarta dengan status SMK Pusat Keunggulan, akreditasi A (Amat Baik), NSS 324036102011, dan Kurikulum Merdeka. Berdasarkan dokumen RKJM 2024-2028 (TP 2024/2025), sekolah membina 288 siswa dengan 29 pendidik dan 12 tenaga kependidikan.",
  visi: "Mewujudkan Lulusan Berakhlak Mulia, Profesional, dan Berdaya Saing Global.",
  misi: [
    "Menanamkan nilai-nilai keislaman dalam setiap aspek pembelajaran untuk membentuk lulusan yang berakhlak mulia.",
    "Mengembangkan pendidikan vokasi yang profesional berbasis teknologi mutakhir dan kebutuhan industri.",
    "Membekali peserta didik dengan keterampilan kewirausahaan dan kemandirian untuk bersaing di era global.",
    "Meningkatkan kompetensi tenaga pendidik dan kependidikan secara berkelanjutan.",
    "Memperkuat kemitraan strategis dengan dunia usaha dan industri dalam dan luar negeri.",
    "Menciptakan lingkungan belajar yang kondusif, berbasis teknologi, dan berwawasan global.",
  ].join("\n"),
  misi_list: [
    "Menanamkan nilai-nilai keislaman dalam setiap aspek pembelajaran untuk membentuk lulusan yang berakhlak mulia.",
    "Mengembangkan pendidikan vokasi yang profesional berbasis teknologi mutakhir dan kebutuhan industri.",
    "Membekali peserta didik dengan keterampilan kewirausahaan dan kemandirian untuk bersaing di era global.",
    "Meningkatkan kompetensi tenaga pendidik dan kependidikan secara berkelanjutan.",
    "Memperkuat kemitraan strategis dengan dunia usaha dan industri dalam dan luar negeri.",
    "Menciptakan lingkungan belajar yang kondusif, berbasis teknologi, dan berwawasan global.",
  ] as string[],
  sejarah:
    "SMK Muhammadiyah 1 Surakarta didirikan pada tanggal 1 Januari 1963 dengan nama awal STM Muhammadiyah Surakarta. Sekolah menerima Surat Tanda Terdaftar dari Majlis Pendidikan dan Pengajaran PDM Kotamadya Surakarta Nomor E-1/I-13/1978 (23 Februari 1978) dan Nomor 3456/II/001/J.T/65679 (19 Agustus 1979), serta Piagam pendaftaran ulang Nomor 3031/78/TM (23 Desember 1978) dari Kanwil Depdikbud Provinsi Jawa Tengah. Pada tahun 1979, sekolah menerima Piagam Pendirian Perguruan Muhammadiyah dari PP Muhammadiyah Nomor 3456/III.102/Jtg.1963/'79 (19 Agustus 1979).\nPada tahun pelajaran 1992/1993, STM Muhammadiyah Surakarta memperoleh status akreditasi TERDAFTAR (No. C 03.487 (U)). Awal tahun pelajaran 1998/1999, sekolah berubah nama menjadi SMK Muhammadiyah 1 Surakarta dengan status DIAKUI (No. B 03.1557 (U)) serta memperoleh Nomor Data Sekolah (NDS) 4203350003 pada 17 Mei 1999. Selanjutnya pada 2 Desember 2002 diterbitkan NIS 400270, dan sesuai SK Kepala Badan Litbang Kemendikbud RI No. 3574/G4/KL/2009 sekolah tercatat dengan NPSN 20328105 (NSS 324036102011).",
  prestasi_catatan: [
    "Fharel Tofa Asyari: Juara 2 Cipta Puisi tingkat Kab/Kota",
    "Nur Ahmad Fahrudin Akbar: Juara 3 Pencak Silat (Putra A), POPDA Kota Surakarta tingkat Kab/Kota",
    "Tegar Aziz Azahra: Juara 1 O2SN Pencak Silat jenjang SMK tingkat Cabang Dinas Provinsi Jawa Tengah",
    "Tim SMK Muhammadiyah 1 Surakarta: Juara 3 Lomba Video Dokumenter tingkat Kota/Kab",
    "Tim SMK Muhammadiyah 1 Surakarta: Juara 1 E-Sport Piala Polsek Serengan tingkat Kota/Kab",
  ].join("\n"),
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
