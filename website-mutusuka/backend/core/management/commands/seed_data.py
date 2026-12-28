"""Management command idempoten untuk mengisi data riil SMK Muhammadiyah 1 Surakarta."""
from datetime import timedelta

from django.conf import settings
from django.core.files.base import ContentFile
from django.core.management.base import BaseCommand
from django.db import transaction
from django.utils import timezone

from core.models import Agenda, Berita, Layanan, Pengurus, Profil, TautanTerkait

SARANA_GEDUNG = [
    "Ruang Kepala Sekolah",
    "Ruang Guru",
    "Ruang Tata Usaha",
    "Ruang Administrasi Keuangan",
    "Ruang Kurikulum",
    "Ruang Kesiswaan",
    "Ruang Kelas",
    "Ruang Komputer",
    "Ruang SPMB",
    "Ruang UKS",
    "Ruang IPM",
    "Studio Musik",
    "Masjid",
    "Koperasi",
    "Lab IPAS",
    "Kantin",
]

SARANA_PRAKTIK = [
    "Bengkel Praktik Siswa Pemesinan",
    "Bengkel Pengelasan",
    "Bengkel Sepeda Motor",
    "Bengkel Kendaraan Ringan",
    "Bengkel Enduro (TeFa)",
    "Bengkel M-Top (UP)",
]

LAYANAN_DATA = [
    # Jurusan / Program Keahlian (4)
    {
        "slug": "teknik-mesin",
        "nama": "Teknik Mesin",
        "kategori": Layanan.Kategori.JURUSAN,
        "ringkasan": "Pembelajaran teknik pemesinan meliputi pekerjaan bubut, frais, dan pembuatan komponen logam presisi.",
        "deskripsi": "Program keahlian Teknik Mesin membekali siswa dengan dasar pemesinan, pembacaan gambar teknik, pengukuran presisi, serta penerapan K3 di Bengkel Praktik Siswa Pemesinan.",
        "asset": "layanan-jurusan.png",
        "urutan": 1,
    },
    {
        "slug": "teknik-pengelasan",
        "nama": "Teknik Pengelasan",
        "kategori": Layanan.Kategori.JURUSAN,
        "ringkasan": "Kompetensi fabrikasi logam dan penyambungan logam untuk kebutuhan industri manufaktur.",
        "deskripsi": "Program keahlian Teknik Pengelasan melatih siswa dalam persiapan material, pembacaan simbol las, dan penerapan standar keselamatan kerja di Bengkel Pengelasan.",
        "asset": "layanan-jurusan.png",
        "urutan": 2,
    },
    {
        "slug": "teknik-sepeda-motor",
        "nama": "Teknik Sepeda Motor",
        "kategori": Layanan.Kategori.JURUSAN,
        "ringkasan": "Perawatan berkala mesin, kelistrikan, serta sistem bahan bakar sepeda motor didukung Teaching Factory.",
        "deskripsi": "Program keahlian Teknik Sepeda Motor mencakup perawatan mesin, sasis, kelistrikan, serta penguatan praktik di Bengkel Sepeda Motor dan Bengkel Enduro (TeFa).",
        "asset": "layanan-jurusan.png",
        "urutan": 3,
    },
    {
        "slug": "teknik-kendaraan-ringan",
        "nama": "Teknik Kendaraan Ringan",
        "kategori": Layanan.Kategori.JURUSAN,
        "ringkasan": "Diagnostik, perawatan berkala, dan perbaikan sistem kendaraan roda empat pada bengkel praktik sekolah.",
        "deskripsi": "Program keahlian Teknik Kendaraan Ringan mempersiapkan siswa pada servis mesin, pemeliharaan sasis, dan kelistrikan kendaraan ringan di Bengkel Kendaraan Ringan.",
        "asset": "layanan-jurusan.png",
        "urutan": 4,
    },
    # Ekstrakurikuler (7)
    {
        "slug": "hizbul-wathan",
        "nama": "Hizbul Wathan",
        "kategori": Layanan.Kategori.EKSTRAKURIKULER,
        "ringkasan": "Gerakan kepanduan resmi Muhammadiyah untuk membentuk kedisiplinan, kemandirian, dan kepemimpinan siswa.",
        "deskripsi": "Kegiatan ekstrakurikuler Hizbul Wathan menumbuhkan nilai tanggung jawab, kerja sama tim, dan akhlak mulia bagi seluruh peserta didik.",
        "asset": "layanan-ekskul.png",
        "urutan": 5,
    },
    {
        "slug": "tapak-suci",
        "nama": "Tapak Suci",
        "kategori": Layanan.Kategori.EKSTRAKURIKULER,
        "ringkasan": "Seni bela diri Putera Muhammadiyah untuk melatih kebugaran jasmani, ketangkasan, dan sportivitas.",
        "deskripsi": "Ekstrakurikuler Tapak Suci menjadi sarana pembinaan fisik, mental, dan sportivitas siswa sesuai nilai Kemuhammadiyahan.",
        "asset": "layanan-ekskul.png",
        "urutan": 6,
    },
    {
        "slug": "bahasa-jepang",
        "nama": "Bahasa Jepang",
        "kategori": Layanan.Kategori.EKSTRAKURIKULER,
        "ringkasan": "Wadah belajar komunikasi bahasa Jepang guna memperluas wawasan global dan kesiapan karier.",
        "deskripsi": "Ekstrakurikuler Bahasa Jepang mendampingi siswa memahami kosakata dan komunikasi dasar untuk mendukung visi berwawasan global.",
        "asset": "layanan-ekskul.png",
        "urutan": 7,
    },
    {
        "slug": "musik-band",
        "nama": "Musik/Band",
        "kategori": Layanan.Kategori.EKSTRAKURIKULER,
        "ringkasan": "Pengembangan minat dan kreativitas seni musik yang didukung fasilitas Studio Musik sekolah.",
        "deskripsi": "Ekstrakurikuler Musik/Band memfasilitasi siswa mengembangkan kreativitas bermusik dan kekompakan tim di Studio Musik SMK Muhammadiyah 1 Surakarta.",
        "asset": "layanan-ekskul.png",
        "urutan": 8,
    },
    {
        "slug": "bulu-tangkis",
        "nama": "Bulu Tangkis",
        "kategori": Layanan.Kategori.EKSTRAKURIKULER,
        "ringkasan": "Kegiatan olahraga rutin untuk pembinaan fisik, koordinasi, dan semangat berkompetisi sehat.",
        "deskripsi": "Ekstrakurikuler Bulu Tangkis melatih ketangkasan, daya tahan, dan sportivitas melalui latihan berkala.",
        "asset": "layanan-ekskul.png",
        "urutan": 9,
    },
    {
        "slug": "futsal",
        "nama": "Futsal",
        "kategori": Layanan.Kategori.EKSTRAKURIKULER,
        "ringkasan": "Olahraga tim yang melatih kerja sama, strategi permainan, dan ketahanan fisik siswa.",
        "deskripsi": "Ekstrakurikuler Futsal membangun kekompakan tim, disiplin latihan, serta kesehatan jasmani peserta didik.",
        "asset": "layanan-ekskul.png",
        "urutan": 10,
    },
    {
        "slug": "safety-riding",
        "nama": "Safety Riding",
        "kategori": Layanan.Kategori.EKSTRAKURIKULER,
        "ringkasan": "Edukasi keselamatan, etika lalu lintas, dan kesadaran berkendara aman bagi siswa.",
        "deskripsi": "Ekstrakurikuler Safety Riding mengedukasi siswa tentang tata tertib lalu lintas, perlengkapan keselamatan, dan perilaku berkendara yang bertanggung jawab.",
        "asset": "layanan-ekskul.png",
        "urutan": 11,
    },
    # Unit Produksi / TeFa (2)
    {
        "slug": "bengkel-enduro-tefa",
        "nama": "Bengkel Enduro (TeFa)",
        "kategori": Layanan.Kategori.UNIT_PRODUKSI,
        "ringkasan": "Unit Teaching Factory untuk pengalaman praktik otomotif berbasis layanan nyata.",
        "deskripsi": "Bengkel Enduro (TeFa) mendukung pembelajaran berbasis industri dan layanan teknis nyata bagi siswa SMK Muhammadiyah 1 Surakarta.",
        "asset": "layanan-tefa.png",
        "urutan": 12,
    },
    {
        "slug": "bengkel-m-top-up",
        "nama": "Bengkel M-Top (UP)",
        "kategori": Layanan.Kategori.UNIT_PRODUKSI,
        "ringkasan": "Unit Produksi sekolah untuk penguatan keterampilan kerja dan layanan praktik siswa.",
        "deskripsi": "Bengkel M-Top (UP) berperan sebagai unit produksi sekolah yang menjembatani pembelajaran praktik dengan budaya kerja profesional.",
        "asset": "layanan-tefa.png",
        "urutan": 13,
    },
]

BERITA_DATA = [
    {
        "slug": "profil-4-jurusan-teknik-smk-muhammadiyah-1-surakarta",
        "judul": "Profil 4 Jurusan Teknik SMK Muhammadiyah 1 Surakarta",
        "ringkasan": "Ringkasan Teknik Mesin, Pengelasan, Sepeda Motor, dan Kendaraan Ringan beserta fasilitas bengkel praktik.",
        "isi": "SMK Muhammadiyah 1 Surakarta (NPSN 20328105, Akreditasi A) menyelenggarakan empat program keahlian teknik: Teknik Mesin, Teknik Pengelasan, Teknik Sepeda Motor, dan Teknik Kendaraan Ringan. Seluruh jurusan didukung 6 bengkel praktik termasuk Bengkel Enduro (TeFa) dan Bengkel M-Top (UP).",
        "status_terbit": Berita.StatusTerbit.TERBIT,
        "days_offset": -1,
    },
    {
        "slug": "bengkel-enduro-tefa-dan-bengkel-m-top-up",
        "judul": "Bengkel Enduro (TeFa) dan Bengkel M-Top (UP) untuk Praktik Nyata",
        "ringkasan": "Kedua unit ini mendukung pembelajaran berbasis produksi dan layanan teknis siswa.",
        "isi": "Selain empat bengkel praktik utama, siswa mendapatkan ruang penguatan keterampilan kerja melalui Bengkel Enduro (TeFa) dan Bengkel M-Top (UP).",
        "status_terbit": Berita.StatusTerbit.TERBIT,
        "days_offset": -3,
    },
    {
        "slug": "tujuh-kegiatan-ekstrakurikuler-pembentuk-karakter-siswa",
        "judul": "Tujuh Kegiatan Ekstrakurikuler Pembentuk Karakter Siswa",
        "ringkasan": "Hizbul Wathan, Tapak Suci, Bahasa Jepang, Musik/Band, Bulu Tangkis, Futsal, dan Safety Riding.",
        "isi": "Tersedia tujuh ekstrakurikuler aktif untuk mendukung minat, bakat, dan pembentukan karakter siswa sesuai nilai Kemuhammadiyahan.",
        "status_terbit": Berita.StatusTerbit.TERBIT,
        "days_offset": -5,
    },
    {
        "slug": "daftar-16-ruang-gedung-penunjang-pembelajaran-dan-ibadah",
        "judul": "Daftar 16 Ruang Gedung Penunjang Pembelajaran dan Ibadah",
        "ringkasan": "Mulai dari ruang kelas, ruang komputer, lab IPAS, studio musik, hingga masjid sekolah.",
        "isi": "Sarana gedung mencakup 16 ruang layanan dan belajar: Ruang Kepala Sekolah, Guru, Tata Usaha, Administrasi Keuangan, Kurikulum, Kesiswaan, Kelas, Komputer, SPMB, UKS, IPM, Studio Musik, Masjid, Koperasi, Lab IPAS, dan Kantin.",
        "status_terbit": Berita.StatusTerbit.TERBIT,
        "days_offset": -7,
    },
    {
        "slug": "kanal-media-sosial-resmi-smk-muhammadiyah-1-surakarta",
        "judul": "Kanal Media Sosial Resmi SMK Muhammadiyah 1 Surakarta",
        "ringkasan": "Ikuti perkembangan sekolah melalui TikTok, Instagram, Threads, Facebook, dan X.",
        "isi": "Kanal resmi sekolah tersedia di TikTok (https://www.tiktok.com/@smk_mutusuka), Instagram (https://www.instagram.com/smk_mutusuka), Threads (https://www.threads.com/@smk_mutusuka), Facebook (https://www.facebook.com/share/1AEmSqscSG/), dan X (https://x.com/SMKMUTUSUKa).",
        "status_terbit": Berita.StatusTerbit.TERBIT,
        "days_offset": -10,
    },
    {
        "slug": "komitmen-akreditasi-a-dan-status-smk-program-keunggulan",
        "judul": "Komitmen Akreditasi A (Amat Baik) dan Status SMK Pusat Keunggulan",
        "ringkasan": "SMK Muhammadiyah 1 Surakarta melayani pendidikan kejuruan di Joyotakan, Serengan.",
        "isi": "Berlokasi di Jl. Kahayan 1 No.1, Joyotakan, Kec. Serengan, Kota Surakarta, Jawa Tengah 57157, sekolah beroperasi sebagai AUM pendidikan di bawah naungan PDM Kota Surakarta.",
        "status_terbit": Berita.StatusTerbit.TERBIT,
        "days_offset": -12,
    },
    {
        "slug": "informasi-layanan-kontak-dan-ruang-spmb-sekolah",
        "judul": "Informasi Layanan Kontak dan Ruang SPMB Sekolah",
        "ringkasan": "Informasi layanan telepon resmi dan kunjungan ke Ruang SPMB di kampus Joyotakan.",
        "isi": "Masyarakat dan calon wali murid dapat menghubungi kontak resmi 0851-1363-4442 atau berkunjung langsung ke Ruang SPMB di Jl. Kahayan 1 No.1, Joyotakan, Kec. Serengan, Kota Surakarta.",
        "status_terbit": Berita.StatusTerbit.TERBIT,
        "days_offset": -15,
    },
    {
        "slug": "rancangan-pengumuman-kalender-akademik-semester-genap",
        "judul": "Rancangan Pengumuman Kalender Akademik Semester Genap",
        "ringkasan": "Draf internal menunggu konfirmasi jadwal resmi dari bidang kurikulum.",
        "isi": "Status masih draf dan disembunyikan dari halaman publik sampai diubah menjadi Terbit setelah jadwal resmi dikonfirmasi pihak sekolah.",
        "status_terbit": Berita.StatusTerbit.DRAF,
        "days_offset": -1,
    },
]

AGENDA_DATA = [
    {
        "nama_kegiatan": "Layanan Informasi Peserta Didik Baru (SPMB)",
        "days_offset": 7,
        "hour": 8,
        "minute": 0,
        "tempat": "Ruang SPMB, SMK Muhammadiyah 1 Surakarta",
        "keterangan": "Layanan informasi pendaftaran dan program keahlian. Hubungi 0851-1363-4442 untuk konfirmasi jadwal.",
    },
    {
        "nama_kegiatan": "Konsultasi Wali Murid dan Pengenalan Bengkel Praktik",
        "days_offset": 14,
        "hour": 9,
        "minute": 0,
        "tempat": "Jl. Kahayan 1 No.1, Joyotakan, Kec. Serengan, Surakarta",
        "keterangan": "Pengenalan fasilitas 16 ruang gedung dan 6 bengkel praktik/TeFa/UP bagi calon wali murid.",
    },
    {
        "nama_kegiatan": "Pembaruan Kalender Akademik Sekolah",
        "days_offset": 21,
        "hour": 10,
        "minute": 0,
        "tempat": "Ruang Kurikulum, SMK Muhammadiyah 1 Surakarta",
        "keterangan": "Menunggu konfirmasi jadwal resmi dari pengurus sekolah.",
    },
    {
        "nama_kegiatan": "Pendataan Awal Profil, Sarana, dan Program Sekolah",
        "days_offset": -10,
        "hour": 8,
        "minute": 30,
        "tempat": "SMK Muhammadiyah 1 Surakarta",
        "keterangan": "Pengumpulan data awal profil, jurusan, ekstrakurikuler, dan sarana prasarana sekolah.",
    },
]

TAUTAN_DATA = [
    {
        "nama": "Website Resmi SMK Muhammadiyah 1 Surakarta",
        "url": "https://mutusuka.sch.id/",
        "urutan": 1,
    },
    {
        "nama": "PDM Kota Surakarta",
        "url": "https://muhammadiyahsolo.com/",
        "urutan": 2,
    },
    {
        "nama": "Pimpinan Pusat Muhammadiyah",
        "url": "https://muhammadiyah.or.id/",
        "urutan": 3,
    },
]


def _attach_seed_image(instance, field_name: str, asset_filename: str) -> None:
    """Pasang file gambar dari seed_assets hanya jika field masih kosong."""
    field = getattr(instance, field_name)
    if field:
        return
    asset_path = settings.BASE_DIR / "seed_assets" / asset_filename
    if not asset_path.exists():
        raise FileNotFoundError(f"Aset seed tidak ditemukan: {asset_path}")
    field.save(asset_filename, ContentFile(asset_path.read_bytes()), save=True)


class Command(BaseCommand):
    help = "Mengisi database dengan data riil SMK Muhammadiyah 1 Surakarta (idempoten)."

    def add_arguments(self, parser):
        parser.add_argument(
            "--reset",
            action="store_true",
            help="Hapus data Profil, Layanan, Berita, Agenda, dan Tautan sebelum mengisi ulang.",
        )

    @transaction.atomic
    def handle(self, *args, **options):
        if options["reset"]:
            TautanTerkait.objects.all().delete()
            Agenda.objects.all().delete()
            Berita.objects.all().delete()
            Layanan.objects.all().delete()
            Pengurus.objects.all().delete()
            Profil.objects.all().delete()

        # 1. Profil (singleton, data terverifikasi dari pihak sekolah & RKJM 2024-2028)
        profil_defaults = {
            "nama": "SMK Muhammadiyah 1 Surakarta",
            "nama_singkat": "SMK Mutusuka",
            "jenis": Profil.JenisOrganisasi.AUM_PENDIDIKAN,
            "organisasi_induk": "PDM Kota Surakarta",
            "npsn": "20328105",
            "status_sekolah": "SMK Pusat Keunggulan",
            "akreditasi": "A",
            "tagline": "Mewujudkan Lulusan Berakhlak Mulia, Profesional, dan Berdaya Saing Global.",
            "tentang": (
                "SMK Muhammadiyah 1 Surakarta (SMK Mutusuka) merupakan Amal Usaha Muhammadiyah "
                "bidang pendidikan di bawah naungan PDM Kota Surakarta dengan status SMK Pusat Keunggulan, "
                "akreditasi A (Amat Baik), NSS 324036102011, dan Kurikulum Merdeka. Berdasarkan dokumen "
                "RKJM 2024-2028 (TP 2024/2025), sekolah membina 288 siswa dengan dukungan 29 pendidik "
                "dan 12 tenaga kependidikan, 4 program keahlian teknik, 7 ekstrakurikuler, 16 ruang gedung, "
                "serta 6 bengkel praktik termasuk Bengkel Enduro (TeFa) dan Bengkel M-Top (UP)."
            ),
            "sejarah": (
                "SMK Muhammadiyah 1 Surakarta didirikan pada tanggal 1 Januari 1963 dengan nama awal "
                "STM Muhammadiyah Surakarta. Sekolah menerima Surat Tanda Terdaftar dari Majlis Pendidikan "
                "dan Pengajaran PDM Kotamadya Surakarta Nomor E-1/I-13/1978 (23 Februari 1978) dan Nomor "
                "3456/II/001/J.T/65679 (19 Agustus 1979), serta Piagam pendaftaran ulang Nomor 3031/78/TM "
                "(23 Desember 1978) dari Kanwil Depdikbud Provinsi Jawa Tengah. Pada tahun 1979, sekolah "
                "menerima Piagam Pendirian Perguruan Muhammadiyah dari PP Muhammadiyah Nomor "
                "3456/III.102/Jtg.1963/'79 (19 Agustus 1979).\n"
                "Pada tahun pelajaran 1992/1993, STM Muhammadiyah Surakarta memperoleh status akreditasi "
                "TERDAFTAR (No. C 03.487 (U)). Awal tahun pelajaran 1998/1999, sekolah berubah nama menjadi "
                "SMK Muhammadiyah 1 Surakarta dengan status DIAKUI (No. B 03.1557 (U)) serta memperoleh "
                "Nomor Data Sekolah (NDS) 4203350003 pada 17 Mei 1999. Selanjutnya pada 2 Desember 2002 "
                "diterbitkan NIS 400270, dan sesuai SK Kepala Badan Litbang Kemendikbud RI No. "
                "3574/G4/KL/2009 sekolah tercatat dengan NPSN 20328105 (NSS 324036102011)."
            ),
            "visi": "Mewujudkan Lulusan Berakhlak Mulia, Profesional, dan Berdaya Saing Global.",
            "misi": "\n".join(
                [
                    "Menanamkan nilai-nilai keislaman dalam setiap aspek pembelajaran untuk membentuk lulusan yang berakhlak mulia.",
                    "Mengembangkan pendidikan vokasi yang profesional berbasis teknologi mutakhir dan kebutuhan industri.",
                    "Membekali peserta didik dengan keterampilan kewirausahaan dan kemandirian untuk bersaing di era global.",
                    "Meningkatkan kompetensi tenaga pendidik dan kependidikan secara berkelanjutan.",
                    "Memperkuat kemitraan strategis dengan dunia usaha dan industri dalam dan luar negeri.",
                    "Menciptakan lingkungan belajar yang kondusif, berbasis teknologi, dan berwawasan global.",
                ]
            ),
            "alamat": "Jl. Kahayan 1 No.1, Joyotakan, Kec. Serengan, Kota Surakarta, Jawa Tengah 57157",
            "telepon": "0851-1363-4442 / (0271) 646 940",
            "email": "smk_muh1ska@yahoo.com",
            "jam_layanan": "",
            "angka_1_label": "Akreditasi",
            "angka_1_nilai": "A",
            "angka_2_label": "Program Keahlian",
            "angka_2_nilai": "4",
            "angka_3_label": "Ekstrakurikuler",
            "angka_3_nilai": "7",
            "sarana_gedung": "\n".join(SARANA_GEDUNG),
            "sarana_praktik": "\n".join(SARANA_PRAKTIK),
            "prestasi_catatan": "\n".join(
                [
                    "Fharel Tofa Asyari: Juara 2 Cipta Puisi tingkat Kab/Kota",
                    "Nur Ahmad Fahrudin Akbar: Juara 3 Pencak Silat (Putra A), POPDA Kota Surakarta tingkat Kab/Kota",
                    "Tegar Aziz Azahra: Juara 1 O2SN Pencak Silat jenjang SMK tingkat Cabang Dinas Provinsi Jawa Tengah",
                    "Tim SMK Muhammadiyah 1 Surakarta: Juara 3 Lomba Video Dokumenter tingkat Kota/Kab",
                    "Tim SMK Muhammadiyah 1 Surakarta: Juara 1 E-Sport Piala Polsek Serengan tingkat Kota/Kab",
                ]
            ),
            "tiktok": "https://www.tiktok.com/@smk_mutusuka",
            "instagram": "https://www.instagram.com/smk_mutusuka",
            "facebook": "https://www.facebook.com/share/1AEmSqscSG/",
            "threads": "https://www.threads.com/@smk_mutusuka",
            "x_twitter": "https://x.com/SMKMUTUSUKa",
        }
        profil = Profil.objects.first()
        if profil is None:
            profil = Profil.objects.create(**profil_defaults)
        else:
            for key, value in profil_defaults.items():
                setattr(profil, key, value)
            profil.save()
        _attach_seed_image(profil, "gambar_hero", "hero-cropped-1.png")

        # 1b. Pengurus (nama kepala sekolah resmi dari RKJM 2024-2028; foto dikosongkan menunggu izin)
        Pengurus.objects.update_or_create(
            jabatan="Kepala Sekolah",
            defaults={
                "nama": "Joko Harinto, S.Pd.",
                "periode": "2024-2028",
                "urutan": 1,
            },
        )

        # 2. Layanan / Program (13 item: 4 jurusan, 7 ekskul, 2 TeFa/UP)
        for item in LAYANAN_DATA:
            layanan, _ = Layanan.objects.update_or_create(
                slug=item["slug"],
                defaults={
                    "nama": item["nama"],
                    "kategori": item["kategori"],
                    "ringkasan": item["ringkasan"],
                    "deskripsi": item["deskripsi"],
                    "urutan": item["urutan"],
                },
            )
            _attach_seed_image(layanan, "gambar", item["asset"])

        # 3. Berita (7 terbit + 1 draf)
        now = timezone.now()
        for item in BERITA_DATA:
            berita, _ = Berita.objects.update_or_create(
                slug=item["slug"],
                defaults={
                    "judul": item["judul"],
                    "ringkasan": item["ringkasan"],
                    "isi": item["isi"],
                    "status_terbit": item["status_terbit"],
                    "tanggal_terbit": now + timedelta(days=item["days_offset"]),
                },
            )
            _attach_seed_image(berita, "gambar_sampul", "berita-sampul.png")

        # 4. Agenda (3 akan datang + 1 selesai) dengan jam operasional sekolah (WIB)
        local_now = timezone.localtime(now)
        for item in AGENDA_DATA:
            scheduled_at = (local_now + timedelta(days=item["days_offset"])).replace(
                hour=item["hour"],
                minute=item["minute"],
                second=0,
                microsecond=0,
            )
            Agenda.objects.update_or_create(
                nama_kegiatan=item["nama_kegiatan"],
                defaults={
                    "waktu_mulai": scheduled_at,
                    "tempat": item["tempat"],
                    "keterangan": item["keterangan"],
                },
            )

        # 5. Tautan Terkait resmi (3 item)
        for item in TAUTAN_DATA:
            TautanTerkait.objects.update_or_create(
                url=item["url"],
                defaults={
                    "nama": item["nama"],
                    "urutan": item["urutan"],
                },
            )

        self.stdout.write(
            self.style.SUCCESS(
                "Seed data SMK Muhammadiyah 1 Surakarta selesai: "
                f"Profil={Profil.objects.count()}, "
                f"Pengurus={Pengurus.objects.count()} (foto menunggu izin tertulis), "
                f"Layanan={Layanan.objects.count()}, "
                f"Berita={Berita.objects.count()} (terbit={Berita.objects.terbit().count()}), "
                f"Agenda={Agenda.objects.count()}, "
                f"TautanTerkait={TautanTerkait.objects.count()}."
            )
        )
