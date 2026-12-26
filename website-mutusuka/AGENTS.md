# AGENTS.md — Panduan Induk Lintas-AI Proyek Website SMK Mutusuka

> File ini adalah **sumber instruksi utama** bagi semua AI coding assistant (Antigravity, Cursor, Codex, Windsurf, Copilot, Claude Code, dll.) yang digunakan oleh anggota kelompok.
> **Baca file ini sepenuhnya** bersama [docs/API_CONTRACT.md](docs/API_CONTRACT.md) dan [docs/COMMIT_PLAN.md](docs/COMMIT_PLAN.md) sebelum menulis atau mengubah kode apa pun.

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

## 3. Aturan Wajib Desain UI (Permintaan Khusus SMK Mutusuka)

Desain antarmuka **wajib** memenuhi seluruh permintaan langsung dari pihak sekolah berikut:

1. **Tombol Garis 3 (`≡`) di Pojok Kanan Atas:**
   - TopBar bersifat *sticky* dan *translucent* (`backdrop-blur-md bg-white/85 z-30`).
   - Kiri: Logo Muhammadiyah + nama singkat **SMK Mutusuka** (*SMK Program Keunggulan*).
   - **Pojok kanan atas:** tombol hamburger garis 3 (`≡`) yang **selalu tampil di desktop maupun mobile** dengan label aksesibel `"Buka Dashboard Navigasi"`.
2. **Left Overlay Drawer (Muncul dari Sisi Kiri):**
   - Saat tombol `≡` kanan atas ditekan, panel navigasi/dashboard meluncur dari **sisi kiri** (`fixed inset-y-0 left-0 z-50 w-80`).
   - Muncul sebagai **overlay layer yang menimpa halaman** di atas backdrop gelap-blur (`fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm`) **tanpa menggeser layout utama**.
   - Mendukung penutupan via tombol `✕`, klik backdrop, dan tombol keyboard `Esc`.
   - Berisi: kartu identitas SMK Mutusuka (NPSN `20328105`, Akreditasi A), navigasi lengkap (`/`, `/profil`, `/layanan`, `/berita`, `/agenda`, `/kontak`), akses **Dashboard Pengurus** (`/kelola` atau `/masuk` + tombol Keluar), dan 5 tautan media sosial resmi.
3. **Desain UI Layered ("Nimpa"):**
   - Beranda (`/`): Hero berlapis gradien emerald-slate (`#064E3B` / `#0F766E` / `#0F172A`, aksen emas `#D97706`) → strip **3 Angka Penting** yang **menimpa tepi bawah hero (`-mt-14 relative z-20 shadow-xl`)** → kartu 3 layanan/program dengan badge melayang & panel judul bertumpuk → 3 berita terbaru → 3 agenda mendatang.
   - Halaman `/kelola`: form tambah/ubah berita juga berupa **overlay modal** di atas tabel manajemen.
4. **Footer Wajib (Anti-Penalti −5):**
   - Menampilkan nama sekolah, alamat, kontak resmi (`0851-1363-4442`), dan **Tautan Terkait** dari API.
   - Keterangan wajib: *"Website ini dibuat untuk tugas kuliah Pemrograman Web berbasis Framework, bukan website resmi SMK Muhammadiyah 1 Surakarta"*.
   - Atribusi resmi logo wajib: *"Logo Muhammadiyah: K. H. Siradj Dahlan, vektor oleh Hibensis, via Wikimedia Commons, lisensi CC BY-SA 4.0"*.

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
3. Desain UI wajib sesuai permintaan sekolah:
   - Tombol garis 3 (≡) di pojok kanan atas TopBar sticky translucent.
   - Saat diklik, muncul Left Overlay Drawer dari SISI KIRI yang menimpa halaman (backdrop gelap-blur, tidak menggeser layout).
   - Gaya UI layered ("nimpa"): 3 angka penting menimpa tepi bawah hero, kartu bertumpuk, modal form /kelola overlay.
   - Footer wajib memuat Tautan Terkait dari API, disclaimer "Website ini dibuat untuk tugas kuliah Pemrograman Web berbasis Framework, bukan website resmi SMK Muhammadiyah 1 Surakarta", dan atribusi Logo Muhammadiyah (Wikimedia Commons, CC BY-SA 4.0).
4. Anti-penalti: JANGAN mengarang data sejarah/misi/prestasi/kepala sekolah yang belum dikonfirmasi (tulis "Belum tersedia"). JANGAN pakai foto siswa/wajah orang tanpa izin. JANGAN commit .env/SECRET_KEY/kunci API. Default DEBUG=False dan CORS dari env (bukan allow all).
5. Saat ini saya mengerjakan Commit #[NO] dari docs/COMMIT_PLAN.md: "[PESAN COMMIT]".
   Tolong kerjakan HANYA cakupan tahap ini, ikuti skema JSON persis di docs/API_CONTRACT.md, dan sertakan langkah verifikasinya.
```
