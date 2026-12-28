# Website SMK Muhammadiyah 1 Surakarta (SMK Mutusuka)

Proyek **Tugas 2 Pemrograman Web berbasis Framework (TIF1336)** dengan arsitektur terpisah:

- **Backend (`backend/`):** Python 3.12+, Django 6.1.4, Django REST Framework 3.18.3, SimpleJWT, `django-cors-headers`, `drf-spectacular` (OpenAPI 3 / Swagger UI), WhiteNoise, `dj-database-url`, `django-storages[s3]`, dan `uv`.
- **Frontend (`frontend/`):** Next.js 16 (App Router, `output: "standalone"`), TypeScript, Tailwind CSS v4.
- **Containerisasi (`compose.yaml`):** PostgreSQL 17, API Gunicorn (non-root), dan Next.js standalone (non-root).
- **CI (`.github/workflows/ci.yml`):** GitHub Actions menjalankan pemeriksaan backend (`check`, validasi OpenAPI `--fail-on-warn`, `test -v 2`, `collectstatic`) serta frontend (`npm ci`, `npm run lint`, `npm run build`).

> **Disclaimer:** Website ini dibuat untuk tugas kuliah Pemrograman Web berbasis Framework (TIF1336), **bukan** website resmi SMK Muhammadiyah 1 Surakarta.

---

## 1. Identitas Anggota Kelompok

| Peran | Nama Lengkap | NIM | Akun GitHub |
|---|---|---|---|
| Anggota A (Backend, Docker & CI) | `Ahmad Zacky Syafa` | `L200240187` | `@gabumon12` |
| Anggota B (Frontend & UI) | `Afifa Najwa Azzahra` | `L200240174` | `@AfifaNajwa` |

---

## 2. Objek AUM yang Dipilih & Tabel Sumber Data

- **Nama Organisasi:** SMK Muhammadiyah 1 Surakarta (`SMK Mutusuka`)
- **Jenis:** `AUM pendidikan`
- **Organisasi Induk:** PDM Kota Surakarta
- **NPSN:** `20328105`
- **Status / Akreditasi:** SMK Pusat Keunggulan · Akreditasi `A` (Amat Baik) · NSS `324036102011`
- **Alamat:** Jl. Kahayan 1 No.1, Joyotakan, Kec. Serengan, Kota Surakarta, Jawa Tengah 57157
- **Kontak Resmi:** `0851-1363-4442` / `(0271) 646 940` · Email publik: `smk_muh1ska@yahoo.com`

### Tabel Sumber Data

| Data | Ringkasan | Sumber | Tanggal Diambil | Status / Izin |
|---|---|---|---|---|
| Profil & identitas sekolah | Nama, NPSN `20328105`, NSS `324036102011`, status SMK Pusat Keunggulan, akreditasi `A` (Amat Baik), Kurikulum Merdeka, alamat, telepon `0851-1363-4442` / `(0271) 646 940`, email `smk_muh1ska@yahoo.com` | Dokumen RKJM 2024-2028, pihak sekolah & `https://mutusuka.sch.id/` | Desember 2026 | Terverifikasi |
| Visi & 6 Misi sekolah | Visi: `Mewujudkan Lulusan Berakhlak Mulia, Profesional, dan Berdaya Saing Global.` beserta 6 butir misi resmi | Dokumen RKJM 2024-2028 (Bab III A.1, hal. 18) | Desember 2026 | Terverifikasi |
| Sejarah sekolah | Riwayat pendirian `1 Januari 1963` (`STM Muhammadiyah Surakarta`) hingga menjadi `SMK Muhammadiyah 1 Surakarta` & NPSN `20328105` | Dokumen RKJM 2024-2028 (Bab II A, hal. 7-8) | Desember 2026 | Terverifikasi |
| Nama Kepala Sekolah | `Joko Harinto, S.Pd.` (periode `2024-2028`) | Dokumen RKJM 2024-2028 (hal. iii & 8) | Desember 2026 | Terverifikasi (foto belum tersedia) |
| 5 Kanal media sosial | TikTok, Instagram, Facebook, Threads, dan X dengan tautan resmi aktif | Data langsung pihak sekolah | Desember 2026 | Terverifikasi |
| 4 Program Keahlian (Jurusan) | Teknik Mesin, Teknik Pengelasan, Teknik Sepeda Motor, Teknik Kendaraan Ringan | Data pihak sekolah & RKJM 2024-2028 | Desember 2026 | Terverifikasi |
| 7 Ekstrakurikuler | Hizbul Wathan, Tapak Suci, Bahasa Jepang, Musik/Band, Bulu Tangkis, Futsal, Safety Riding | Data pihak sekolah | Desember 2026 | Terverifikasi |
| 16 Sarana Gedung & Ruang | Ruang Kepala Sekolah, Guru, TU, Administrasi Keuangan, Kurikulum, Kesiswaan, Kelas, Komputer, SPMB, UKS, IPM, Studio Musik, Masjid, Koperasi, Lab IPAS, Kantin | Data pihak sekolah | Desember 2026 | Terverifikasi |
| 6 Sarana Praktik / Bengkel | Bengkel Praktik Siswa Pemesinan, Pengelasan, Sepeda Motor, Kendaraan Ringan, Bengkel Enduro (TeFa), Bengkel M-Top (UP) | Data pihak sekolah | Desember 2026 | Terverifikasi |
| 5 Prestasi siswa | Cipta Puisi (Juara 2), Pencak Silat POPDA (Juara 3), O2SN Pencak Silat (Juara 1 Cabdin Jateng), Video Dokumenter (Juara 3), E-Sport Piala Polsek Serengan (Juara 1) | Data langsung pihak sekolah | Desember 2026 | Terverifikasi |
| Foto utama (hero) | `hero-cropped-1.png` / `mutusuka-hero.png` | `https://mutusuka.sch.id/wp-content/uploads/2026/07/cropped-1.png` | Desember 2026 | Kredit dicantumkan di footer |
| Logo Muhammadiyah | Vektor standar tanpa perubahan | Wikimedia Commons (`File:Muhammadiyah.svg`, CC BY-SA 4.0) | Desember 2026 | Atribusi lengkap di footer |
| 3 Tautan terkait resmi | `mutusuka.sch.id`, `muhammadiyahsolo.com`, `muhammadiyah.or.id` | Website resmi masing-masing | Desember 2026 | Terverifikasi aktif |
| Foto kepala sekolah & jam layanan | Belum tersedia / menunggu izin foto | — | — | Dikosongkan |

- **Pengurus pemberi izin tertulis:** `Kepala Sekolah`
- *Catatan privasi:* Lembar surat tugas & izin bertanda tangan dikirim terpisah melalui Google Classroom dan **tidak** diunggah ke repositori GitHub. Tidak ada foto wajah siswa/staf yang diunggah tanpa izin tertulis.

---

## 3. Kode yang Dipakai Ulang dari Tugas 1

Tidak ada kode yang dipakai ulang dari Tugas 1. Seluruh kode backend (`backend/`), frontend (`frontend/`), Docker (`compose.yaml`), dan workflow CI (`.github/workflows/ci.yml`) dibangun baru khusus untuk Tugas 2.

---

## 4. Tabel Kontribusi Anggota

Berdasarkan riwayat commit dan Pull Request pada branch `master`:

| Anggota | Branch | Pull Request | Commit | Ringkasan Kontribusi |
|---|---|---|---|---|
| Anggota A (`@gabumon12` / `l200240187`) | `master`, `feat/backend-core`, `feat/docker-compose`, `ci/github-actions`, `docs/final-readme` | [PR #1](https://github.com/gabumon12/2026-tugas2-membangun-website-prm-aum-dengan-drf/pull/1), [PR #2](https://github.com/gabumon12/2026-tugas2-membangun-website-prm-aum-dengan-drf/pull/2), [PR #3](https://github.com/gabumon12/2026-tugas2-membangun-website-prm-aum-dengan-drf/pull/3) | 01–07, 14–17, 18 | Inisialisasi monorepo & kontrak API, spesifikasi UI & preview HTML, setup Django 6 + DRF (`uv`), 7 model & slug unik, kustomisasi Admin, API publik/staf JWT + Swagger, `seed_data` riil, 15 test `APITestCase`, Dockerfile BE/FE, `compose.yaml`, object storage S3 & proxy throttle, GitHub Actions CI, dan README akhir |
| Anggota B (`@AfifaNajwa` / `Afifa Najwa Azzahra`) | `feat/frontend-shell`, `feat/frontend-public`, `feat/frontend-kelola` | [PR #4](https://github.com/gabumon12/2026-tugas2-membangun-website-prm-aum-dengan-drf/pull/4), [PR #5](https://github.com/gabumon12/2026-tugas2-membangun-website-prm-aum-dengan-drf/pull/5), [PR #6](https://github.com/gabumon12/2026-tugas2-membangun-website-prm-aum-dengan-drf/pull/6) | 08–13 | Scaffold Next.js App Router + Tailwind + API client dual-URL & helper auth JWT, `AppShell` berlapis dengan tombol garis 3 kanan atas & drawer overlay kiri + Footer, halaman Beranda/Profil/Layanan/Berita (search & pagination URL)/Agenda/404, Kontak validasi per field, serta `/masuk` dan `/kelola` dengan unggah gambar |

---

## 5. Diagram Arsitektur

```mermaid
flowchart LR
    U["Browser Pengguna / Staf"]
    FE["Frontend Next.js 16 (App Router)\nVercel · Domain Pribadi HTTPS"]
    BE["Backend REST API (Django 6 + DRF)\nRender / Railway · HTTPS"]
    DB["PostgreSQL 17\nSupabase / Neon"]
    ST["Cloud Object Storage (S3)\nSupabase Storage / R2 / AWS S3"]

    U -- "HTTPS (Halaman Publik & /kelola)" --> FE
    U -- "HTTPS + Authorization: Bearer (JWT)" --> BE
    FE -- "SSR / Fetch API" --> BE
    BE -- "DATABASE_URL (SSL)" --> DB
    BE -- "django-storages (Upload & URL Publik)" --> ST
```

- **Mode Docker Compose lokal (`compose.yaml`):** Service `web` (port `3000`) mengakses API lewat jaringan internal Docker `API_INTERNAL_URL=http://api:8000`, sedangkan browser mengakses `NEXT_PUBLIC_API_URL=http://localhost:8000`. Database memakai `postgres:17` (volume `postgres_data`) dan file media memakai volume `media_data` dengan `SERVE_MEDIA=True` walau `DEBUG=False`.
- **URL media absolut:** Backend mengutamakan `PUBLIC_API_BASE_URL` saat membangun URL media lokal/Docker sehingga gambar selalu valid di browser meskipun halaman di-render di server Next.js.

---

## 6. Cara Menjalankan Proyek

### A. Menjalankan Lokal Tanpa Docker

**1. Backend (`website-mutusuka/backend/`)**

```powershell
cd website-mutusuka/backend
Copy-Item .env.example .env
# Isi SECRET_KEY lokal di file .env (jangan pernah commit .env)
uv sync --frozen
uv run python manage.py migrate
uv run python manage.py seed_data
uv run python manage.py createsuperuser
uv run python manage.py runserver
```

Menjalankan test suite (15 `APITestCase`):

```powershell
uv run python manage.py test -v 2
```

- API: `http://localhost:8000/api/`
- Swagger UI: `http://localhost:8000/api/docs/`
- Django Admin: `http://localhost:8000/admin/`

**2. Frontend (`website-mutusuka/frontend/`)**

```powershell
cd website-mutusuka/frontend
Copy-Item .env.example .env.local
npm ci
npm run dev
```

Pemeriksaan lint & build produksi:

```powershell
npm run lint
npm run build
```

- Frontend: `http://localhost:3000`

### B. Menjalankan dengan Docker Compose (Satu Perintah)

```powershell
cd website-mutusuka
docker compose up --build
```

Isi data awal dan akun staf admin (di terminal baru):

```powershell
docker compose exec api uv run python manage.py seed_data
docker compose exec api uv run python manage.py createsuperuser
```

Uji persistensi volume (data PostgreSQL & gambar unggahan tetap ada):

```powershell
docker compose down
docker compose up
```

- Frontend: `http://localhost:3000`
- API: `http://localhost:8000/api/` · Docs: `http://localhost:8000/api/docs/`

> File `compose.yaml` menggunakan `env_file` opsional (`required: false`) dengan default env dev aman sehingga hasil clone bersih langsung dapat dijalankan.

---

## 7. Deployment, URL Produksi & Alasan Pemilihan Platform

| Komponen | Platform | URL Produksi | Alasan Pemilihan |
|---|---|---|---|
| Frontend (Next.js) | Vercel | `<https://mutusuka.<domain-pribadi>>` | Integrasi bawaan Next.js App Router, HTTPS otomatis, dukungan subdomain kustom mudah |
| Backend API (Django + DRF) | Render / Railway | `<https://api.mutusuka.<domain-pribadi>>` | Mendukung container `backend/Dockerfile` (`uv` + Gunicorn + `migrate`), env terkelola |
| OpenAPI / Swagger UI | Render / Railway | `<https://api.mutusuka.<domain-pribadi>/api/docs/>` | Dihasilkan langsung oleh `drf-spectacular` dari kode API |
| Database | Supabase / Neon (PostgreSQL) | Dikelola via `DATABASE_URL` | PostgreSQL terkelola dengan SSL, free tier memadai untuk tugas kuliah |
| Media / Object Storage | Supabase Storage (S3) / R2 / AWS S3 | Dikelola via `STORAGE_*` | Gambar unggahan staf tetap permanen setelah redeploy (tidak hilang di filesystem ephemeral) |
| CI/CD | GitHub Actions | [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) | Otomatis memverifikasi test backend, skema OpenAPI, lint, dan build frontend tiap push/PR |

---

## 8. Domain Pribadi & Tabel Record DNS

> Domain yang digunakan adalah **domain pribadi mahasiswa** (mis. `.my.id` atau `.web.id` melalui registrar resmi PANDI, masa aktif minimal 1 tahun) dan **tidak** meniru domain resmi sekolah (`*.sch.id`) tanpa persetujuan tertulis pengurus.

- **Nama Domain:** `<isi-domain-pribadi.my.id>`
- **Registrar:** `<isi-nama-registrar-resmi-PANDI>`
- **Masa Aktif:** `<isi-tanggal-aktif s.d. tanggal-kedaluwarsa>`

| Type | Host / Name | Target / Value | Fungsi |
|---|---|---|---|
| `CNAME` | `mutusuka` | `<target-cname-vercel>` | Subdomain Frontend Next.js (HTTPS) |
| `CNAME` | `api.mutusuka` *(opsional/bonus)* | `<target-cname-render-atau-railway>` | Subdomain Backend API Django + DRF (HTTPS) |

---

## 9. Environment Variables

Seluruh variabel rahasia diatur di environment variable platform / file `.env` lokal yang diabaikan oleh `.gitignore`. Lihat template lengkap tanpa nilai rahasia di:

- Backend: [`backend/.env.example`](backend/.env.example)
- Frontend: [`frontend/.env.example`](frontend/.env.example)

Variabel produksi utama yang wajib diperhatikan:

- **Backend:** `SECRET_KEY` (string acak kuat), `DEBUG=False`, `ALLOWED_HOSTS`, `CSRF_TRUSTED_ORIGINS` (lengkap `https://`), `CORS_ALLOWED_ORIGINS` (hanya domain FE, bukan allow-all), `DATABASE_URL` + `DB_SSL_REQUIRE=True`, `PUBLIC_API_BASE_URL`, `NUM_PROXIES=1`, `USE_X_FORWARDED_HOST=True`, `SERVE_MEDIA=False` (bila memakai cloud object storage), serta variabel `STORAGE_*`.
- **Frontend:** `API_INTERNAL_URL` (dipakai Server Component / SSR) dan `NEXT_PUBLIC_API_URL` (ditanam saat build untuk kode browser).

---

## 10. Autentikasi JWT, Penyimpanan Token & Analisis Risiko

Implementasi autentikasi staf berada di [`frontend/src/lib/auth.ts`](frontend/src/lib/auth.ts):

- **Mekanisme & Masa Berlaku:** Login lewat `POST /api/auth/token/` mengembalikan pasangan token SimpleJWT (`access` berlaku **30 menit**, `refresh` berlaku **1 hari**). Token dikirim pada header `Authorization: Bearer <access>` (bukan cookie, karena frontend dan backend berada di origin/domain terpisah).
- **Lokasi Penyimpanan:** Token disimpan di **`sessionStorage`** browser dengan key `mutusuka.tokens`.
- **Risiko Keamanan & Mitigasi:**
  - *Cross-Site Scripting (XSS):* JavaScript berbahaya yang berhasil berjalan di origin frontend dapat membaca `sessionStorage`. Mitigasinya meliputi escaping bawaan React (tanpa `dangerouslySetInnerHTML`), pemisahan peran staf (`is_staff=True` diverifikasi backend pada setiap endpoint `/api/kelola/*`), CORS terbatas hanya pada domain FE, dan masa aktif `access` token singkat (30 menit).
  - *Perbandingan dengan `localStorage`:* `sessionStorage` otomatis terhapus ketika tab browser ditutup sehingga memperkecil jendela eksposur dibanding `localStorage`.
- **Perilaku Saat Token Kedaluwarsa:** Saat `authFetch()` menerima respons `401`, helper otomatis memanggil `POST /api/auth/token/refresh/` (terdeduplikasi lewat variabel `pending` agar tidak memicu refresh ganda paralel), menyimpan token baru, lalu mengulang request awal. Bila refresh token juga kedaluwarsa (`401`), `logout()` menghapus `mutusuka.tokens` dan pengguna diarahkan kembali ke `/masuk`.

---

## 11. Akun Demo Staf, Atribusi & Dokumen Pendukung

- **Akun Demo Staf:** Dikirim terpisah melalui Google Classroom kepada dosen dan **tidak pernah di-commit** ke repositori.
- **Atribusi Logo & Foto (terpasang di [`frontend/src/components/Footer.tsx`](frontend/src/components/Footer.tsx)):**
  - *Logo Muhammadiyah:* K. H. Siradj Dahlan, vektor oleh Hibensis, via Wikimedia Commons, lisensi [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
  - *Foto hero:* Website Resmi SMK Muhammadiyah 1 Surakarta ([mutusuka.sch.id](https://mutusuka.sch.id/)).
- **Dokumen Teknis Internal:**
  - Kontrak API & data terverifikasi: [`docs/API_CONTRACT.md`](docs/API_CONTRACT.md)
  - Papan progres 18 commit: [`docs/COMMIT_PLAN.md`](docs/COMMIT_PLAN.md)
  - Spesifikasi desain UI: [`docs/UI_DESIGN_SPEC.md`](docs/UI_DESIGN_SPEC.md)
