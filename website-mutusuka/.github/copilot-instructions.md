# GitHub Copilot Instructions — Website SMK Mutusuka

Selalu jadikan ketiga dokumen ini sebagai acuan utama sebelum menyarankan atau mengubah kode:

- `AGENTS.md` (aturan proyek, stack terkunci, desain UI khusus sekolah, anti-penalti)
- `docs/API_CONTRACT.md` (endpoint, skema JSON, environment variables, data riil sekolah)
- `docs/COMMIT_PLAN.md` (checklist 18 commit bertahap dan kepemilikan tugas)

## Konvensi Backend (`backend/`)
- Kelola dependensi hanya dengan **`uv`** (`pyproject.toml` + `uv.lock`).
- Gunakan **Django 6.x + DRF 3.17+**, **SimpleJWT** via header `Authorization: Bearer`, **`django-cors-headers`**, **`drf-spectacular`**, dan **WhiteNoise**.
- Default `DEBUG=False`; baca `SECRET_KEY`, `ALLOWED_HOSTS`, `CSRF_TRUSTED_ORIGINS`, `CORS_ALLOWED_ORIGINS`, `DATABASE_URL`, dan `PUBLIC_API_BASE_URL` dari env.
- Endpoint `GET /api/profil/` mengembalikan **satu objek JSON**, bukan list.
- Endpoint publik berita memakai custom manager/QuerySet `Berita.objects.terbit()`; berita draf atau bertanggal masa depan harus `404` pada detail.
- Gunakan `PUBLIC_API_BASE_URL` saat membentuk URL media absolut agar SSR Next.js di dalam Docker tidak mengembalikan hostname internal `http://api:8000/media/...` ke browser.
- Jangan mengarang data riil atau menambahkan foto orang/siswa tanpa izin tertulis.

## Konvensi Frontend (`frontend/`)
- Gunakan **Next.js App Router + TypeScript + Tailwind CSS** dengan `output: "standalone"`.
- Gunakan **dual API URL**: `API_INTERNAL_URL` (Server Component/SSR) dan `NEXT_PUBLIC_API_URL` (browser). Jangan *hardcode* URL API.
- Petakan query URL frontend `/berita?page=2&q=kata` ke query backend `/api/berita/?page=2&search=kata`.
- Halaman dinamis wajib memakai `export const dynamic = "force-dynamic"` atau mekanisme revalidate agar data baru langsung tampil.
- Terapkan UI khusus sekolah: tombol **garis 3 (`≡`) kanan atas** membuka **Left Overlay Drawer dari kiri** menimpa layar dengan backdrop blur; layout **layered ("nimpa")** pada hero, strip 3 angka penting, kartu, dan modal `/kelola`.
- Footer wajib memuat Tautan Terkait dari API, disclaimer tugas kuliah, dan atribusi resmi Logo Muhammadiyah (Wikimedia Commons, CC BY-SA 4.0).

## Konvensi Git & Commit
- Ikuti format Conventional Commits (`<tipe>(<scope>): <ringkasan>`) dan kerjakan 1 tahap sesuai `docs/COMMIT_PLAN.md`.
- Pastikan `.env`, `db.sqlite3`, `media/`, `.venv/`, `node_modules/`, dan file `*surat-tugas*` / `*lembar-izin*` tidak pernah masuk commit.
- Perbarui `docs/API_CONTRACT.md` sebelum mengubah format respons API.
