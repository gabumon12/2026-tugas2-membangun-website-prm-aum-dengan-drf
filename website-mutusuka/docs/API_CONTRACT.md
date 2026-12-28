# API_CONTRACT.md — Kontrak API & Sumber Data Riil SMK Mutusuka

> Dokumen ini adalah **Single Source of Truth** antara **Backend (`backend/`)** dan **Frontend (`frontend/`)**.
> Jika ada perubahan URL, nama field, atau kode status HTTP, **perbarui dokumen ini terlebih dahulu** sebelum mengubah kode BE/FE.

---

## 1. Environment Variables Wajib

| Variabel | Lokasi | Contoh Nilai Dev / Docker | Keterangan |
|---|---|---|---|
| `SECRET_KEY` | Backend | *(isi lewat env lokal/platform)* | Wajib di produksi; jangan di-commit |
| `DEBUG` | Backend | `True` (lokal) / `False` (Docker & prod) | Default kode harus `False` |
| `ALLOWED_HOSTS` | Backend | `localhost,127.0.0.1,api` | Dipisah koma |
| `CSRF_TRUSTED_ORIGINS` | Backend | `http://localhost:8000` | Lengkap dengan skema `http(s)://` |
| `CORS_ALLOWED_ORIGINS` | Backend | `http://localhost:3000` | Hanya domain FE; bukan allow all |
| `DATABASE_URL` | Backend | *(kosong → SQLite)* / `postgres://...` | Parsed via `dj-database-url` |
| `PUBLIC_API_BASE_URL` | Backend | `http://localhost:8000` | Prefix URL media absolut agar valid di browser saat SSR Docker (menghindari `http://api:8000/media/...`) |
| `NUM_PROXIES` | Backend | `0` (lokal) / `1` (prod di balik proxy) | Agar throttling membaca IP asli klien |
| `API_INTERNAL_URL` | Frontend | `http://api:8000` (Docker) | Dipakai Server Component / SSR di jaringan internal Docker |
| `NEXT_PUBLIC_API_URL` | Frontend | `http://localhost:8000` | Dipakai kode browser; ditanam saat build Next.js |

---

## 2. Daftar Endpoint & Skema JSON Eksak

Semua endpoint berada di bawah `/api/`. URL gambar selalu berupa **URL absolut** (`string | null`).

### 2.1 Endpoint Publik (Tanpa Login)

#### `GET /api/profil/`
Mengembalikan **satu objek JSON (bukan array)**.

```json
{
  "nama": "SMK Muhammadiyah 1 Surakarta",
  "nama_singkat": "SMK Mutusuka",
  "jenis": "AUM pendidikan",
  "organisasi_induk": "PDM Kota Surakarta",
  "npsn": "20328105",
  "status_sekolah": "SMK Pusat Keunggulan",
  "akreditasi": "A",
  "tagline": "Mewujudkan Lulusan Berakhlak Mulia, Profesional, dan Berdaya Saing Global.",
  "tentang": "...",
  "sejarah": "SMK Muhammadiyah 1 Surakarta didirikan pada tanggal 1 Januari 1963...",
  "visi": "Mewujudkan Lulusan Berakhlak Mulia, Profesional, dan Berdaya Saing Global.",
  "misi": "Menanamkan nilai-nilai keislaman...",
  "misi_list": [
    "Menanamkan nilai-nilai keislaman dalam setiap aspek pembelajaran untuk membentuk lulusan yang berakhlak mulia."
  ],
  "alamat": "Jl. Kahayan 1 No.1, Joyotakan, Kec. Serengan, Kota Surakarta, Jawa Tengah 57157",
  "telepon": "0851-1363-4442 / (0271) 646 940",
  "email": "smk_muh1ska@yahoo.com",
  "jam_layanan": "",
  "gambar_hero": "http://localhost:8000/media/profil/hero.png",
  "angka_penting": [
    { "label": "Akreditasi", "nilai": "A" },
    { "label": "Program Keahlian", "nilai": "4" },
    { "label": "Ekstrakurikuler", "nilai": "7" }
  ],
  "sarana_gedung": [
    "Ruang Kepala Sekolah",
    "Ruang Guru"
  ],
  "sarana_praktik": [
    "Bengkel Praktik Siswa Pemesinan",
    "Bengkel Pengelasan"
  ],
  "prestasi_catatan": "Fharel Tofa Asyari: Juara 2 Cipta Puisi tingkat Kab/Kota\n...",
  "media_sosial": {
    "tiktok": "https://www.tiktok.com/@smk_mutusuka",
    "instagram": "https://www.instagram.com/smk_mutusuka",
    "facebook": "https://www.facebook.com/share/1AEmSqscSG/",
    "threads": "https://www.threads.com/@smk_mutusuka",
    "x": "https://x.com/SMKMUTUSUKa"
  }
}
```
> Catatan DB: `angka_penting` di-serialize dari 6 kolom eksplisit (`angka_1_label`, `angka_1_nilai`, `angka_2_label`, `angka_2_nilai`, `angka_3_label`, `angka_3_nilai`). `misi_list`, `sarana_gedung`, dan `sarana_praktik` di-serialize sebagai array string dari field teks per baris.

#### `GET /api/pengurus/`
Mengembalikan array pengurus terurut berdasarkan `urutan` ascending:

```json
[
  {
    "id": 1,
    "nama": "...",
    "jabatan": "...",
    "periode": "2022–2027",
    "foto": null,
    "urutan": 1
  }
]
```

#### `GET /api/layanan/` & `GET /api/layanan/<slug>/`
- Opsional query filter: `?kategori=jurusan|ekstrakurikuler|unit_produksi`
- `GET /api/layanan/` mengembalikan array objek; `GET /api/layanan/<slug>/` mengembalikan satu objek (`404` bila slug tidak ditemukan).

```json
{
  "id": 1,
  "nama": "Teknik Mesin",
  "slug": "teknik-mesin",
  "kategori": "jurusan",
  "kategori_label": "Jurusan / Program Keahlian",
  "ringkasan": "...",
  "deskripsi": "...",
  "gambar": "http://localhost:8000/media/layanan/teknik-mesin.png",
  "urutan": 1
}
```

#### `GET /api/berita/` & `GET /api/berita/<slug>/`
- Pagination: `PageNumberPagination`, **6 item per halaman** (`?page=1`).
- Pencarian: `?search=kata` (mencari pada `judul` dan `isi`).
  - **Penting untuk Frontend:** URL halaman FE menggunakan `/berita?page=2&q=kata`, lalu saat fetch ke BE dipetakan menjadi `/api/berita/?page=2&search=kata`.
- Hanya menampilkan berita dengan `status_terbit="terbit"` **dan** `tanggal_terbit <= now()`.
- `GET /api/berita/<slug>/` wajib mengembalikan **`404`** untuk berita draf atau bertanggal di masa depan.

```json
{
  "count": 7,
  "next": "http://localhost:8000/api/berita/?page=2",
  "previous": null,
  "results": [
    {
      "id": 1,
      "judul": "...",
      "slug": "...",
      "ringkasan": "...",
      "isi": "...",
      "gambar_sampul": "http://localhost:8000/media/berita/sampul.png",
      "tanggal_terbit": "2026-12-20T08:00:00+07:00",
      "status_terbit": "terbit"
    }
  ]
}
```

#### `GET /api/agenda/`
- Filter query wajib didukung:
  - `?waktu=akan-datang` → `waktu_mulai >= now()`, urut **terdekat** (`waktu_mulai` ascending)
  - `?waktu=selesai` → `waktu_mulai < now()`, urut **terbaru** (`waktu_mulai` descending)

```json
[
  {
    "id": 1,
    "nama_kegiatan": "...",
    "waktu_mulai": "2027-01-15T08:00:00+07:00",
    "tempat": "SMK Muhammadiyah 1 Surakarta",
    "keterangan": "..."
  }
]
```

#### `GET /api/tautan/`
Mengembalikan array tautan terkait terurut `urutan` ascending:

```json
[
  {
    "id": 1,
    "nama": "Website Resmi SMK Muhammadiyah 1 Surakarta",
    "url": "https://mutusuka.sch.id/",
    "urutan": 1
  }
]
```

#### `POST /api/pesan/`
- Akses publik (`AllowAny`), dibatasi **throttle `5/hour` per IP**.
- Validasi minimal: `nama` (min 2 karakter), `email` (format valid), `subjek` (min 4 karakter), **`pesan` (min 20 karakter)**.
- Request body:
```json
{
  "nama": "Budi Santoso",
  "email": "budi@example.com",
  "subjek": "Informasi SPMB",
  "pesan": "Mohon informasi jadwal pendaftaran peserta didik baru tahun ajaran mendatang."
}
```
- Respons **`201 Created`** (data tersimpan) atau **`400 Bad Request`** berisi objek error per field, mis.:
```json
{
  "pesan": ["Pesan minimal 20 karakter."]
}
```

---

### 2.2 Autentikasi & Endpoint Kelola (Khusus Staf `is_staff=True`)

Header wajib: `Authorization: Bearer <access>`
- Tanpa token → **`401 Unauthorized`**
- Token valid tetapi `is_staff=False` → **`403 Forbidden`**

| Method & Endpoint | Request / Keterangan | Respons |
|---|---|---|
| `POST /api/auth/token/` | `{ "username", "password" }` | `200`: `{ "access", "refresh" }` / `401` |
| `POST /api/auth/token/refresh/` | `{ "refresh" }` | `200`: `{ "access" }` / `401` |
| `GET /api/kelola/berita/` | Semua berita (**termasuk draf & masa depan**) | `200`: paginated/list berita |
| `POST /api/kelola/berita/` | `multipart/form-data` atau JSON (`judul`, `ringkasan`, `isi`, `tanggal_terbit`, `status_terbit`, opsional `gambar_sampul` ≤ 4 MB) | `201`: objek berita |
| `GET /api/kelola/berita/<id>/` | Detail berita (termasuk draf) | `200` |
| `PATCH /api/kelola/berita/<id>/` | Ubah sebagian field berita + unggah ulang gambar | `200` |
| `DELETE /api/kelola/berita/<id>/` | Hapus berita | `204` |
| `GET /api/kelola/pesan/` | Daftar pesan masuk, terbaru di atas (`-waktu_kirim`) | `200`: list pesan (`id`, `nama`, `email`, `subjek`, `pesan`, `waktu_kirim`, `sudah_dibaca`) |
| `GET /api/kelola/pesan/<id>/` | Detail pesan masuk | `200` |
| `PATCH /api/kelola/pesan/<id>/` | **Hanya** field `{ "sudah_dibaca": true }` | `200` |
| `POST / PUT / DELETE /api/kelola/pesan/` | **Ditolak** (pesan tidak bisa dibuat, diubah isinya, atau dihapus lewat endpoint kelola) | `405 Method Not Allowed` |

### 2.3 Dokumentasi OpenAPI
- `GET /api/schema/` — skema OpenAPI 3 (YAML/JSON)
- `GET /api/docs/` — Swagger UI (`drf-spectacular`)

---

## 3. Data Riil Terverifikasi SMK Muhammadiyah 1 Surakarta

> Data di bawah bersumber langsung dari pihak sekolah & data publik resmi (`mutusuka.sch.id` / Kemendikdasmen). **Dilarang menambahkan data fiktif** untuk field yang bertanda *belum konfirmasi / belum tersedia*.

### 3.1 Profil Sekolah
- **Nama:** SMK Muhammadiyah 1 Surakarta
- **Nama singkat:** SMK Mutusuka
- **Jenis:** `AUM pendidikan`
- **Organisasi induk:** PDM Kota Surakarta
- **NPSN:** `20328105`
- **Status:** SMK Pusat Keunggulan
- **Akreditasi:** `A` (Amat Baik)
- **NSS:** `324036102011`
- **Alamat:** Jl. Kahayan 1 No.1, Joyotakan, Kec. Serengan, Kota Surakarta, Jawa Tengah 57157
- **Kontak:** `0851-1363-4442` / `(0271) 646 940`
- **Email publik (verifikasi ke pengurus):** `smk_muh1ska@yahoo.com`
- **Visi (RKJM 2024-2028):** `Mewujudkan Lulusan Berakhlak Mulia, Profesional, dan Berdaya Saing Global.`
- **Misi (RKJM 2024-2028, 6 butir):**
  1. Menanamkan nilai-nilai keislaman dalam setiap aspek pembelajaran untuk membentuk lulusan yang berakhlak mulia.
  2. Mengembangkan pendidikan vokasi yang profesional berbasis teknologi mutakhir dan kebutuhan industri.
  3. Membekali peserta didik dengan keterampilan kewirausahaan dan kemandirian untuk bersaing di era global.
  4. Meningkatkan kompetensi tenaga pendidik dan kependidikan secara berkelanjutan.
  5. Memperkuat kemitraan strategis dengan dunia usaha dan industri dalam dan luar negeri.
  6. Menciptakan lingkungan belajar yang kondusif, berbasis teknologi, dan berwawasan global.
- **Sejarah (RKJM 2024-2028 Bab II A, hal. 7-8):** Didirikan `1 Januari 1963` sebagai `STM Muhammadiyah Surakarta`; SK Terdaftar PDM Surakarta `E-1/I-13/1978` (23 Februari 1978) & `3456/II/001/J.T/65679` (19 Agustus 1979); Piagam Kanwil Depdikbud Jateng `3031/78/TM` (23 Desember 1978); Piagam Pendirian PP Muhammadiyah `3456/III.102/Jtg.1963/'79` (19 Agustus 1979); `TERDAFTAR` TP 1992/1993 (`C 03.487 (U)`); berubah menjadi `SMK Muhammadiyah 1 Surakarta` berstatus `DIAKUI` TP 1998/1999 (`B 03.1557 (U)`); NDS `4203350003` (17 Mei 1999); NIS `400270` (2 Desember 2002); NPSN `20328105` (SK Kepala Badan Litbang Kemendikbud RI No. `3574/G4/KL/2009`).
- **Kepala Sekolah (RKJM 2024-2028):** `Joko Harinto, S.Pd.` (periode `2024-2028`; *foto belum tersedia menunggu izin*)
- **Prestasi (5 item resmi dari pihak sekolah):**
  1. Fharel Tofa Asyari: Juara 2 Cipta Puisi tingkat Kab/Kota
  2. Nur Ahmad Fahrudin Akbar: Juara 3 Pencak Silat (Putra A), POPDA Kota Surakarta tingkat Kab/Kota
  3. Tegar Aziz Azahra: Juara 1 O2SN Pencak Silat jenjang SMK tingkat Cabang Dinas Provinsi Jawa Tengah
  4. Tim SMK Muhammadiyah 1 Surakarta: Juara 3 Lomba Video Dokumenter tingkat Kota/Kab
  5. Tim SMK Muhammadiyah 1 Surakarta: Juara 1 E-Sport Piala Polsek Serengan tingkat Kota/Kab
- **Media Sosial:**
  - TikTok: `https://www.tiktok.com/@smk_mutusuka`
  - Instagram: `https://www.instagram.com/smk_mutusuka`
  - Facebook: `https://www.facebook.com/share/1AEmSqscSG/`
  - Threads: `https://www.threads.com/@smk_mutusuka`
  - X: `https://x.com/SMKMUTUSUKa`
- **3 Angka Penting (100% faktual):**
  1. `Akreditasi` → `A`
  2. `Program Keahlian` → `4`
  3. `Ekstrakurikuler` → `7`

### 3.2 Sarana dan Prasarana
- **Gedung / Ruang (16 item):**
  1. Ruang Kepala Sekolah
  2. Ruang Guru
  3. Ruang Tata Usaha
  4. Ruang Administrasi Keuangan
  5. Ruang Kurikulum
  6. Ruang Kesiswaan
  7. Ruang Kelas
  8. Ruang Komputer
  9. Ruang SPMB
  10. Ruang UKS
  11. Ruang IPM
  12. Studio Musik
  13. Masjid
  14. Koperasi
  15. Lab IPAS
  16. Kantin
- **Praktik / Bengkel (6 item):**
  1. Bengkel Praktik Siswa Pemesinan
  2. Bengkel Pengelasan
  3. Bengkel Sepeda Motor
  4. Bengkel Kendaraan Ringan
  5. Bengkel Enduro (TeFa)
  6. Bengkel M-Top (UP)

### 3.3 Layanan / Program
- **Jurusan / Program Keahlian (`kategori="jurusan"`, 4 item):**
  1. Teknik Mesin
  2. Teknik Pengelasan
  3. Teknik Sepeda Motor
  4. Teknik Kendaraan Ringan
- **Ekstrakurikuler (`kategori="ekstrakurikuler"`, 7 item):**
  1. Hizbul Wathan
  2. Tapak Suci
  3. Bahasa Jepang
  4. Musik/Band
  5. Bulu Tangkis
  6. Futsal
  7. Safety Riding
- **Unit Produksi / TeFa (`kategori="unit_produksi"`, 2 item):**
  1. Bengkel Enduro (TeFa)
  2. Bengkel M-Top (UP)

### 3.4 Tautan Terkait Resmi (3 item)
1. **Website Resmi SMK Muhammadiyah 1 Surakarta** — `https://mutusuka.sch.id/`
2. **PDM Kota Surakarta** — `https://muhammadiyahsolo.com/`
3. **Pimpinan Pusat Muhammadiyah** — `https://muhammadiyah.or.id/`
