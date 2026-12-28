# COMMIT_PLAN.md — Papan Progres & Rencana 18 Commit Bertahap

> Gunakan file ini sebagai papan koordinasi tim dan AI.
> **Aturan:** Kerjakan tepat **1 commit per langkah**, jalankan verifikasi, pastikan bebas rahasia, lalu ubah `- [ ]` menjadi `- [x]`.

---

## Peta Branch yang Disarankan

- **Anggota A (Backend & Infra):** `feat/backend-core`, `feat/docker-compose`, `ci/github-actions`
- **Anggota B (Frontend & UI):** `feat/frontend-shell`, `feat/frontend-public`, `feat/frontend-kelola`
- **Bersama:** `docs/final-readme` (merge tiap branch ke `main` lewat Pull Request)

Pastikan identitas Git sudah sesuai di laptop masing-masing:
```powershell
git config user.name "Nama Lengkap / Username GitHub"
git config user.email "email-terdaftar-github@example.com"
```

---

## Fase 0 — Inisialisasi Monorepo & Perangkat Sinkronisasi Tim

- [x] **01** · **Pemilik:** Bersama · **Branch:** `main`
  - **Commit:** `chore: initialize monorepo structure, gitignore, and team ai guides`
  - **Cakupan:** `.gitignore`, `AGENTS.md`, `CLAUDE.md`, `.github/copilot-instructions.md`, `docs/API_CONTRACT.md`, `docs/COMMIT_PLAN.md`
  - **Verifikasi:** `git status` memastikan file lokal sensitif terabaikan

---

## Fase A — Backend Django 6 + DRF (`backend/`)

- [x] **02** · **Pemilik:** Anggota A · **Branch:** `feat/backend-core`
  - **Commit:** `chore(be): setup django 6 and drf project with uv`
  - **Cakupan:** `pyproject.toml`, `uv.lock`, `manage.py`, `config/settings.py` (env-based, default `DEBUG=False`, CORS, WhiteNoise, `PUBLIC_API_BASE_URL`), `config/urls.py`, `backend/.env.example`
  - **Verifikasi:** `uv run python manage.py check` lulus

- [x] **03** · **Pemilik:** Anggota A · **Branch:** `feat/backend-core`
  - **Commit:** `feat(be): add core models, custom published manager, and unique slug`
  - **Cakupan:** `core/models.py` (7 model wajib + field profil SMK Mutusuka & kategori layanan), `BeritaQuerySet.terbit()`, helper slug unik, migrasi `0001_initial.py`
  - **Verifikasi:** `uv run python manage.py migrate` sukses

- [x] **04** · **Pemilik:** Anggota A · **Branch:** `feat/backend-core`
  - **Commit:** `feat(be): customize django admin for smk mutusuka`
  - **Cakupan:** `core/admin.py` (Profil singleton, `prepopulated_fields` slug, `date_hierarchy` Berita, Pesan read-only, `site_header` SMK Muhammadiyah 1 Surakarta)
  - **Verifikasi:** Login `/admin/` dan uji tambah/ubah data

- [x] **05** · **Pemilik:** Anggota A · **Branch:** `feat/backend-core`
  - **Commit:** `feat(be): implement public and staff api endpoints with jwt and swagger`
  - **Cakupan:** `core/permissions.py` (`IsStaffUser`, `IsStaffOrReadOnly`), `core/serializers.py` (validasi pesan ≥ 20 karakter, gambar ≤ 4 MB, URL media absolut), `core/views.py`, `core/urls.py`, SimpleJWT (`/api/auth/token/` & `/refresh/`), throttle `POST /api/pesan/`, `/api/schema/` & `/api/docs/`
  - **Verifikasi:** Buka `/api/docs/` dan uji endpoint publik sesuai `docs/API_CONTRACT.md`

- [x] **06** · **Pemilik:** Anggota A · **Branch:** `feat/backend-core`
  - **Commit:** `feat(be): add seed_data command with real smk mutusuka data`
  - **Cakupan:** `core/management/commands/seed_data.py` + `backend/seed_assets/` (data riil SMK Muhammadiyah 1 Surakarta: 4 jurusan, 7 ekskul, 2 TeFa/UP, 16 gedung, 6 bengkel, 3 tautan resmi; tanpa mengarang sejarah/misi/prestasi/foto orang)
  - **Verifikasi:** `uv run python manage.py seed_data` sukses & cek `GET /api/profil/`, `/api/layanan/`

- [x] **07** · **Pemilik:** Anggota A · **Branch:** `feat/backend-core`
  - **Commit:** `test(be): add api test suite for public, validation, and auth rules`
  - **Cakupan:** `core/tests.py` (min. 8 `APITestCase`: semua publik 200 & profil objek tunggal, draf/masa depan 404, pagination 6/hal & search, filter agenda, pesan 201/400, proteksi 401/403/201 `/api/kelola/*`, tolak POST `/api/kelola/pesan/`)
  - **Verifikasi:** `uv run python manage.py test -v 2` semua **OK**

---

## Fase B — Frontend Next.js App Router + UI Layered (`frontend/`)

- [x] **08** · **Pemilik:** Anggota B · **Branch:** `feat/frontend-shell`
  - **Commit:** `chore(fe): scaffold next.js app router with tailwind and api client`
  - **Cakupan:** `package.json`, `package-lock.json`, `next.config.ts` (`output: "standalone"`), `frontend/.env.example`, `src/lib/api.ts` (dual URL `API_INTERNAL_URL` & `NEXT_PUBLIC_API_URL`), `src/lib/auth.ts` (JWT `sessionStorage` + auto-refresh)
  - **Verifikasi:** `npm run lint` lulus

- [x] **09** · **Pemilik:** Anggota B · **Branch:** `feat/frontend-shell`
  - **Commit:** `feat(fe): build layered app shell with top-right menu and left overlay drawer`
  - **Cakupan:** `AppShell.tsx`, `TopBar.tsx` (tombol **garis 3 `≡` pojok kanan atas**), `LeftOverlayDrawer.tsx` (**muncul dari kiri menimpa halaman + backdrop blur**), `Footer.tsx` (Tautan Terkait dari API, disclaimer tugas kuliah, atribusi Logo Muhammadiyah)
  - **Verifikasi:** Uji klik `≡` kanan atas → drawer muncul dari kiri (HP 375px & desktop 1440px), tutup dengan `Esc` dan klik backdrop

- [ ] **10** · **Pemilik:** Anggota B · **Branch:** `feat/frontend-public`
  - **Commit:** `feat(fe): implement beranda and profil pages with layered cards`
  - **Cakupan:** `src/app/page.tsx` (hero + **3 angka penting menimpa tepi bawah hero**, 3 layanan/program, 3 berita, 3 agenda), `src/app/profil/page.tsx` (identitas, visi/misi/sejarah, **16 gedung & 6 bengkel praktik/TeFa/UP**, catatan prestasi, pengurus), `loading.tsx`, `error.tsx`
  - **Verifikasi:** Cek tampilan `/` dan `/profil` dengan backend menyala

- [ ] **11** · **Pemilik:** Anggota B · **Branch:** `feat/frontend-public`
  - **Commit:** `feat(fe): implement layanan, berita search-pagination, agenda, and 404`
  - **Cakupan:** `/layanan`, `/layanan/[slug]` (filter Jurusan/Ekskul/TeFa), `/berita` (sinkron `?page=&q=` ke `?search=` BE), `/berita/[slug]`, `/agenda` (akan datang & selesai terpisah), `not-found.tsx`
  - **Verifikasi:** Uji pagination, pencarian URL, dan slug tidak valid → 404

- [ ] **12** · **Pemilik:** Anggota B · **Branch:** `feat/frontend-public`
  - **Commit:** `feat(fe): implement kontak page with per-field api validation`
  - **Cakupan:** `/kontak` (alamat, kontak `0851-1363-4442`, 5 akun media sosial, formulir `POST /api/pesan/` dengan error per field tepat di bawah input + reset & pesan sukses)
  - **Verifikasi:** Uji kirim pesan < 20 karakter (error tampil di bawah field) & pesan valid (sukses)

- [x] **13** · **Pemilik:** Anggota B · **Branch:** `feat/frontend-kelola`
  - **Commit:** `feat(fe): implement staff login and kelola dashboard with image upload`
  - **Cakupan:** `/masuk` (login JWT), `/kelola` (proteksi redirect ke `/masuk`, tabel berita termasuk draf, **overlay modal** CRUD berita + unggah gambar ≤ 4 MB, daftar pesan masuk + tandai sudah dibaca, tombol keluar)
  - **Verifikasi:** `npm run build` sukses; uji tambah berita bergambar & tandai pesan

---

## Fase C — Dockerisasi (`compose.yaml`)

- [x] **14** · **Pemilik:** Anggota A · **Branch:** `feat/docker-compose`
  - **Commit:** `build(docker): add backend and frontend dockerfiles`
  - **Cakupan:** `backend/Dockerfile` (Python slim, `uv`, `collectstatic`, Gunicorn, non-root), `backend/entrypoint.sh`, `backend/.dockerignore`, `frontend/Dockerfile` (multi-stage standalone, non-root), `frontend/.dockerignore`
  - **Verifikasi:** Build masing-masing image sukses

- [x] **15** · **Pemilik:** Anggota A · **Branch:** `feat/docker-compose`
  - **Commit:** `build(docker): add compose.yaml for postgres, api, and web`
  - **Cakupan:** `compose.yaml` (`postgres:17` + healthcheck, `api` + volume media, `web` port 3000; default env dev aman agar fresh clone langsung jalan)
  - **Verifikasi:** `docker compose up --build`, `seed_data`, `createsuperuser`, admin tetap bergaya (`DEBUG=False`), lalu `down` → `up` data & gambar tetap ada

---

## Fase D — Produksi, Object Storage & CI

- [x] **16** · **Pemilik:** Anggota A · **Branch:** `feat/docker-compose`
  - **Commit:** `feat(be): enable cloud object storage and proxy throttle config`
  - **Cakupan:** Aktivasi `django-storages` (Supabase Storage/S3) atau Cloudinary via env, `NUM_PROXIES`, `CSRF_TRUSTED_ORIGINS` & `CORS_ALLOWED_ORIGINS` domain produksi
  - **Verifikasi:** `uv run python manage.py test` tetap lulus; uji upload media tetap ada setelah redeploy

- [x] **17** · **Pemilik:** Anggota A · **Branch:** `ci/github-actions`
  - **Commit:** `ci: add github actions for backend tests and frontend build`
  - **Cakupan:** `.github/workflows/ci.yml` menjalankan `uv run python manage.py test` dan `npm ci && npm run build` setiap push *(target bonus +3)*
  - **Verifikasi:** Push ke GitHub & pastikan workflow berstatus hijau

---

## Fase E — Data Konfirmasi Sekolah & Dokumentasi Akhir

- [ ] **18** · **Pemilik:** Bersama · **Branch:** `docs/final-readme`
  - **Commit:** `docs: update readme with data sources, architecture, dns, and deployment info`
  - **Cakupan:** Pembaruan data tambahan sekolah (bila sejarah/misi/kepala sekolah/berita terbaru sudah terkonfirmasi + izin tertulis), tabel sumber data, diagram arsitektur, tabel DNS & domain pribadi, penjelasan penyimpanan token JWT & risikonya, serta tabel kontribusi anggota
  - **Verifikasi:** Cocokkan seluruh poin bagian **Yang dikumpulkan** pada soal Tugas 2

---

## Checklist Keamanan Sebelum Setiap `git commit` & `git push`

- [ ] `git status` bersih dari `.env`, `db.sqlite3`, `media/`, `.venv/`, `node_modules/`, dan file `*surat-tugas*` / `*lembar-izin*`
- [ ] `git diff --cached` bebas dari `SECRET_KEY`, password database, API key, maupun akun demo staf
- [ ] Pesan commit sesuai format `<tipe>(<scope>): <ringkasan>` dan mencakup 1 tahap saja
- [ ] Status checklist di `docs/COMMIT_PLAN.md` sudah diperbarui
