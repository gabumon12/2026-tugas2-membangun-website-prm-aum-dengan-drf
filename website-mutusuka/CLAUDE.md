# CLAUDE.md

Sebelum membuat rencana, mengedit file, atau menjalankan perintah di repo ini, **WAJIB baca ketiga file berikut**:

1. `AGENTS.md` — panduan induk lintas-AI, stack terkunci, desain UI sekolah, aturan anti-penalti, dan pembagian kerja.
2. `docs/API_CONTRACT.md` — kontrak endpoint REST API, skema JSON eksak, environment variables, dan data riil SMK Muhammadiyah 1 Surakarta.
3. `docs/UI_DESIGN_SPEC.md` — design tokens, hierarki `z-index`, spesifikasi komponen, dan tautan [prototipe Figma interaktif](https://www.figma.com/design/oTeAYgRbevEMm8YJ7WP6ZL).
4. `docs/COMMIT_PLAN.md` — urutan 18 commit bertahap dan papan checklist progres tim.

## Pengingat Cepat 4 Aturan Krusial

1. **Stack terkunci:** Backend Django 6 + DRF 3.17+ + `uv` + SimpleJWT (`Authorization: Bearer`) + `drf-spectacular`; Frontend Next.js (App Router) + TypeScript + Tailwind CSS (`output: "standalone"`).
2. **UI sekolah v2 & Anti AI-Slop (`ENERGY 2 / RHYTHM 3 / MOTION 2`):** Mengacu ke `docs/UI_DESIGN_SPEC.md` & `preview/index.html`. Latar off-white `#FAF9F6`, aksen utama Emerald `#065F46` + emas tua halus (`#92400E`/`#FDE68A`, `<= 5%`), divider `1px`, `tabular-nums`, tanpa em dash (`—`)/emoji/neon/3-kolom kartu ikon berkotak. Full-bleed hero `cropped-1.png` + Highlight Switcher, Master-Detail 4 Jurusan + Slide-Over kanan, band `#064E3B` TeFa & 7 Ekskul, tombol `Menu ≡` kanan atas → **Left Overlay Drawer dari kiri** menimpa layar, serta proteksi `/masuk` → `/kelola`.
3. **Kepatuhan data & keamanan:** Dilarang mengarang data yang belum dikonfirmasi (tulis `"Belum tersedia"`), dilarang memakai foto wajah siswa/orang tanpa izin tertulis, dilarang commit `.env` / rahasia / surat tugas bertanda tangan, default `DEBUG=False`, dan CORS wajib dari environment variable.
4. **Satu kontrak API & commit bertahap:** Ikuti skema di `docs/API_CONTRACT.md` secara persis (perubahan kontrak harus diperbarui di dokumen tersebut lebih dulu), kerjakan **1 tahap commit per perubahan** sesuai `docs/COMMIT_PLAN.md`, lalu centang progres setelah terverifikasi.
