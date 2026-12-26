# AGENTS.md — Panduan Induk Lintas-AI Proyek Website SMK Mutusuka

> File ini adalah **sumber instruksi utama** bagi semua AI coding assistant (Antigravity, Cursor, Codex, Windsurf, Copilot, Claude Code, dll.) yang digunakan oleh anggota kelompok.
> **Baca file ini sepenuhnya** bersama [docs/API_CONTRACT.md](docs/API_CONTRACT.md), [docs/UI_DESIGN_SPEC.md](docs/UI_DESIGN_SPEC.md), dan [docs/COMMIT_PLAN.md](docs/COMMIT_PLAN.md) sebelum menulis atau mengubah kode apa pun.
> **Prototipe Figma Interaktif:** https://www.figma.com/design/oTeAYgRbevEMm8YJ7WP6ZL (`fileKey`: `oTeAYgRbevEMm8YJ7WP6ZL`)

---

## 1. Konteks Proyek

- **Mata Kuliah:** Pemrograman Web berbasis Framework (TIF1336) — **Tugas 2**
- **Objek AUM:** **SMK Muhammadiyah 1 Surakarta** (`SMK Mutusuka`)
  - Jenis: **AUM pendidikan**
  - NPSN: `20328105`
  - Status: **SMK Program Keunggulan**
  - Akreditasi: **A**
  - Organisasi Induk: **PDM Kota Surakarta**
  - Website lama yang diperbarui: `https://mutusuka.sch.id/`
- **Struktur Monorepo (`website-mutusuka/`):**
  - `backend/` — Django 6 + Django REST Framework
  - `frontend/` — Next.js (App Router) + TypeScript + Tailwind CSS
  - `compose.yaml` — Docker Compose (`postgres:17`, `api`, `web`)
  - `docs/` — Kontrak API & Papan Rencana Commit

---

## 2. Stack Terkunci (DILARANG Mengganti Tanpa Diskusi Tim)

### Backend (`backend/`)
- **Python 3.12+**, **Django 6.x**, **Django REST Framework 3.17+**
- **uv** sebagai pengelola dependensi (`pyproject.toml` dan `uv.lock` wajib di-commit)
- **djangorestframework-simplejwt** — autentikasi JWT dikirim melalui header `Authorization: Bearer <token>` (**bukan** cookie)
- **django-cors-headers** — CORS dibaca dari environment variable (`CORS_ALLOWED_ORIGINS`)
- **drf-spectacular** — dokumentasi API di `/api/schema/` dan `/api/docs/`
- **WhiteNoise** — menyajikan static files admin saat `DEBUG=False`
- **dj-database-url** + `psycopg[binary]` — SQLite untuk dev lokal, PostgreSQL untuk Docker & produksi
- **django-storages[s3]** (atau Cloudinary) — media unggahan permanen di produksi

### Frontend (`frontend/`)
- **Next.js (App Router)** + **TypeScript** + **Tailwind CSS**
- **`output: "standalone"`** pada `next.config.ts` untuk Docker multi-stage build
- Lockfile (`package-lock.json` atau `pnpm-lock.yaml`) wajib di-commit
- Halaman yang memuat data dinamis wajib memakai `export const dynamic = "force-dynamic"` atau revalidasi agar berita baru langsung muncul tanpa rebuild
- URL API dibaca dari env: **`API_INTERNAL_URL`** (SSR di Docker, mis. `http://api:8000`) dan **`NEXT_PUBLIC_API_URL`** (browser, mis. `http://localhost:8000`)

### Docker & Target Produksi
- `compose.yaml` dengan 3 service: `db` (`postgres:17`), `api`, `web` — harus langsung berjalan dari fresh clone (`docker compose up --build`) tanpa langkah manual
- Target produksi: **Vercel** (FE, domain pribadi HTTPS wajib) + **Render / Railway** (BE, HTTPS) + **Supabase / Neon** (PostgreSQL) + **Supabase Storage / Cloudinary** (Media)

---

## 3. Aturan Wajib Desain UI (Desain v2 + Anti AI-Slop)

Desain antarmuka **wajib** mengikuti [docs/UI_DESIGN_SPEC.md](docs/UI_DESIGN_SPEC.md) dan acuan interaktif [preview/index.html](preview/index.html) (Design Read: warm editorial berlapis dengan interaksi kaya, dial `ENERGY 2 / RHYTHM 3 / MOTION 2`):

1. **Palet Ketat & Anti AI-Slop:**
   - Dominan latar terang/off-white (`#FAF9F6`, `#FFFFFF`, `#F3F4F1`) dan teks gelap kontras tinggi (`#111827`, `#4B5563`, `#6B7280`).
   - Aksen utama **Emerald Muhammadiyah** (`#065F46` / `#064E3B` / tint `#ECFDF5`), ditambah aksen halus **Emas Tua Muhammadiyah** (`#92400E` / `#FEF3C7` di latar terang, `#FDE68A` di `#064E3B`, porsi `<= 5%`) khusus penanda Akreditasi A & garis aksen tipis.
   - **DILARANG:** gradasi neon/ungu-biru, gradient text, glowing orb, glassmorphism berlebihan (maks 1 scrim overlay), emoji di badge/error, karakter em dash (`—`) di teks UI, panah dekoratif di setiap tombol, pil eyebrow di atas `<h1>`, blueprint grid dekoratif, dan pola klise kartu 3-kolom identik dengan ikon berkotak.
   - **Hindari carditis:** gunakan alignment rapi, whitespace terstruktur, dan divider `1px #E5E7EB`. Shadow hanya untuk layer yang menimpa (*nimpa*): strip angka penting terpadu di tepi Hero, Left Overlay Drawer, Right Slide-Over, dan modal `/kelola`.
   - Gunakan **`tabular-nums`** (`font-variant-numeric: tabular-nums`) pada semua angka, statistik, NPSN (`20328105`), nomor urut, tanggal, dan jadwal.
   - Gunakan istilah nyata sekolah (**SPMB/PPDB**, **Kurikulum**, **Kalender Akademik**, **Ekstrakurikuler**, **Prestasi**) tanpa buzzword klise.
2. **Hero Foto Resmi & Interaktivitas v2:**
   - Hero full-bleed memakai foto `https://mutusuka.sch.id/wp-content/uploads/2026/07/cropped-1.png` (`fetchpriority="high"`, scrim directional `#064E3B`/`#0F172A`, kredit wajib di footer) + **Highlight Switcher** (`Visi`, `4 Jurusan`, `TeFa`, `SPMB`) + strip 3 angka terpadu nimpa.
   - Beranda wajib memvariasikan komposisi (`RHYTHM 3`): Master-Detail 4 Jurusan + **Right Slide-Over Detail**, band kontras `#064E3B` untuk TeFa & 7 Ekstrakurikuler interaktif, dan split asimetris Berita/Agenda.
   - `/profil` punya pencarian & detail klik Sarpras; `/berita` punya filter kategori, pencarian, pagination 6/hal, dan salin tautan; `/agenda` memakai tab; `/kelola` terproteksi `/masuk` serta mendukung Tambah, Edit, Toggle Draf/Terbit 1-klik, dan Hapus.
3. **Tombol Garis 3 (`≡`) Kanan Atas → Left Overlay Drawer (Sisi Kiri):**
   - TopBar hybrid solid `#FFFFFF` + border bawah `1px #E5E7EB`; tombol **`Menu` + garis 3 (`≡`)** minimal `44×44px` di pojok kanan atas selalu tampil (desktop & mobile).
   - Drawer (`z-50`) muncul dari kiri menimpa layar di atas scrim tanpa menggeser layout, dengan focus trap, `Escape`, pengembalian fokus, status autentikasi pengurus, dan 5 medsos resmi.
4. **Aksesibilitas & State:** state hover/focus-visible (`2px solid #065F46`), `cursor: pointer`, input mobile `>= 16px`, responsif mobile-tablet-desktop tanpa overflow, serta state loading/empty/error pada setiap fetch API.
5. **Footer Wajib (Anti-Penalti −5):** latar `#064E3B`, teks kontras tinggi, Tautan Terkait dari API, disclaimer tugas kuliah, atribusi Logo Muhammadiyah (Wikimedia Commons, CC BY-SA 4.0), dan kredit foto hero (`mutusuka.sch.id`).

---

## 4. Larangan Keras (Anti-Penalti Rubrik Tugas 2)

- **DILARANG mengarang data** (penalti **−10**). Sejarah, misi, prestasi 3 tahun terakhir, serta nama/foto kepala sekolah yang belum dikonfirmasi pihak sekolah **wajib ditulis jujur `"Belum tersedia"`**.
- **DILARANG memasang foto anak/siswa/wajah orang tanpa izin tertulis** dari pihak AUM (penalti **−10**). Gunakan ilustrasi netral/grafis di `backend/seed_assets/` sampai foto berizin tersedia.
- **DILARANG meng-commit rahasia/dokumen sensitif** (penalti **−10**): `.env`, `SECRET_KEY`, password database, API key storage, akun demo staf, dan lembar izin/surat tugas bertanda tangan.
- **DILARANG menyetel `DEBUG=True`** di produksi (penalti **−5**). Default di `settings.py` harus `DEBUG=False`.
- **DILARANG menyetel `CORS_ALLOW_ALL_ORIGINS=True`** di produksi (penalti **−3**).
- **DILARANG mendaftarkan domain yang meniru nama resmi sekolah** (mis. `smkmuh1ska.sch.id`) tanpa izin tertulis pengurus (penalti **−5**). Gunakan subdomain dari domain pribadi.
- **DILARANG menulis URL API secara *hardcode*** di kode frontend.

---

## 5. Pembagian Area Kerja & Anti-Konflik Git

| Anggota | Area Utama | Branch yang Disarankan |
|---|---|---|
| **Anggota A (Backend & Infra)** | `backend/`, `compose.yaml`, `.github/workflows/` | `feat/backend-core`, `feat/docker-compose`, `ci/github-actions` |
| **Anggota B (Frontend & UI)** | `frontend/` | `feat/frontend-shell`, `feat/frontend-public`, `feat/frontend-kelola` |
| **Bersama** | `docs/`, `README.md` | Pull Request ke `main` setelah review singkat |

**Aturan sinkronisasi:**
- Jangan mengedit area milik anggota lain dalam branch yang sama kecuali mendesak dan sudah dikoordinasikan.
- Jika ada kebutuhan perubahan field, URL, atau format JSON API, **wajib perbarui `docs/API_CONTRACT.md` terlebih dahulu** dan beri tahu rekan sebelum mengubah kode BE/FE.

---

## 6. Alur Wajib Setiap Sesi AI

Setiap kali memulai sesi pengerjaan dengan AI, ikuti urutan ini:

1. **Baca konteks:** `AGENTS.md`, `docs/API_CONTRACT.md`, dan `docs/COMMIT_PLAN.md`.
2. **Cek posisi saat ini:** periksa checklist di `docs/COMMIT_PLAN.md` dan jalankan `git log -n 10 --oneline` serta `git status`.
3. **Pilih tepat 1 tahap commit** dari `docs/COMMIT_PLAN.md` (jangan menggabungkan beberapa fase dalam satu commit besar).
4. **Implementasi & verifikasi** sesuai kolom *Verifikasi Sebelum Commit* pada tahap tersebut (termasuk cek `git status` dan `git diff --cached` untuk memastikan tidak ada rahasia bocor).
5. **Perbarui status checklist** (`- [ ]` → `- [x]`) di `docs/COMMIT_PLAN.md`, lalu commit dengan format Conventional Commits (`<tipe>(<scope>): <ringkasan>`).

---

## 7. Template Prompt Copy-Paste (Untuk AI Web: ChatGPT / Gemini / Claude Web)

Jika anggota tim menggunakan AI berbasis web yang tidak otomatis membaca file repo, salin dan tempel prompt ini di awal chat (lampirkan juga isi `docs/API_CONTRACT.md` jika sedang menyentuh API):

```text
Saya sedang mengerjakan bagian [Backend/Frontend/Docker] proyek monorepo Tugas 2 TIF1336: Website SMK Muhammadiyah 1 Surakarta (SMK Mutusuka, NPSN 20328105, Akreditasi A, SMK Program Keunggulan).

ATURAN PROYEK WAJIB:
1. Stack terkunci: Backend = Python 3.12+ / Django 6 / DRF 3.17+ / uv / SimpleJWT (Authorization Bearer header) / drf-spectacular / WhiteNoise; Frontend = Next.js App Router + TypeScript + Tailwind CSS (output: "standalone").
2. Dual API URL di Next.js: gunakan API_INTERNAL_URL (SSR Docker: http://api:8000) dan NEXT_PUBLIC_API_URL (browser: http://localhost:8000). Jangan hardcode URL API.
3. Desain UI wajib v2 (Sekolah + Anti AI-Slop, dial ENERGY 2 / RHYTHM 3 / MOTION 2):
   - Latar off-white (#FAF9F6) + teks kontras tinggi (#111827/#4B5563) + aksen utama Emerald (#065F46/#064E3B) + aksen halus emas tua (#92400E/#FDE68A <= 5%). Hindari carditis (divider 1px #E5E7EB), pakai tabular-nums.
   - Hero full-bleed foto resmi cropped-1.png + scrim emerald + Highlight Switcher + strip 3 angka terpadu nimpa; Master-Detail 4 Jurusan + Right Slide-Over; band kontras #064E3B TeFa & 7 Ekskul; proteksi /masuk -> /kelola (Tambah, Edit, Toggle Draf/Terbit, Hapus).
   - DILARANG: gradasi neon/ungu-biru, gradient text, glowing orb, glassmorphism berlebihan, emoji di badge/error, em dash (—) di teks UI, dan kartu 3-kolom ikon berkotak.
   - Tombol "Menu" + garis 3 (≡) pojok kanan atas membuka Left Overlay Drawer dari SISI KIRI menimpa layar (focus trap + Escape).
   - Footer wajib memuat Tautan Terkait, disclaimer tugas kuliah, atribusi Logo Muhammadiyah, dan kredit foto hero (mutusuka.sch.id).
4. Anti-penalti: JANGAN mengarang data sejarah/misi/prestasi/kepala sekolah yang belum dikonfirmasi (tulis "Belum tersedia"). JANGAN pakai foto siswa/wajah orang tanpa izin. JANGAN commit .env/SECRET_KEY/kunci API. Default DEBUG=False dan CORS dari env (bukan allow all).
5. Saat ini saya mengerjakan Commit #[NO] dari docs/COMMIT_PLAN.md: "[PESAN COMMIT]".
   Tolong kerjakan HANYA cakupan tahap ini, ikuti skema JSON persis di docs/API_CONTRACT.md, dan sertakan langkah verifikasinya.
```
