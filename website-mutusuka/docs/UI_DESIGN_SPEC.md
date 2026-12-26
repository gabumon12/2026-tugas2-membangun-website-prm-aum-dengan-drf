# UI_DESIGN_SPEC.md: Spesifikasi Desain UI v2 SMK Muhammadiyah 1 Surakarta

> Dokumen ini mengunci keputusan desain hasil sesi `/grill-me` (v1 Anti AI-Slop dan peningkatan interaktivitas v2) agar seluruh anggota tim dan AI assistant membangun antarmuka yang hidup, berlapis, penuh interaksi nyata, tepercaya, dan bebas AI-slop.

---

## 1. Design Read dan Dials (v2)

> **Design Read:** *"Reading this as: institutional vocational school website (AUM Pendidikan) for students, parents, teachers, and staff of SMK Muhammadiyah 1 Surakarta, in a confident warm editorial style with layered overlays and rich functional interactions, dial ENERGY 2 / RHYTHM 3 / MOTION 2."*

- **ENERGY 2 (Hidup dan Terkendali):** Full-bleed photo hero dengan scrim emerald terukur, kontras kuat antara blok off-white `#FAF9F6` dan band emerald tua `#064E3B`, serta aksen emas tua Muhammadiyah (`<= 5%`).
- **RHYTHM 3 (Bervariasi Nyata):** setiap seksi Beranda memiliki komposisi berbeda (Hero + Highlight Switcher → Strip statistik terpadu nimpa → Master-Detail Split 4 Jurusan → Band gelap TeFa & 7 Ekskul interaktif → Split asimetris Berita/Agenda).
- **MOTION 2 (Fungsional dan Halus):** transisi `Left Overlay Drawer` (`260ms`), `Right Slide-Over` (`280ms`), scroll-reveal halus via `IntersectionObserver`, serta state hover/active; seluruhnya mematuhi `prefers-reduced-motion: reduce`.

---

## 2. Tautan Preview HTML dan Prototipe Figma

- **Preview HTML Interaktif v2 (Acuan Utama Terkini):** [preview/index.html](../preview/index.html)
- **File Figma:** [SMK Muhammadiyah 1 Surakarta: Website Prototype](https://www.figma.com/design/oTeAYgRbevEMm8YJ7WP6ZL) (`fileKey`: `oTeAYgRbevEMm8YJ7WP6ZL`)
- **Status Sinkronisasi Figma:** Kanvas Figma memuat 14 token & 8 layar dasar Anti AI-Slop; pembaruan ke v2 (full-bleed foto `cropped-1.png` + Highlight Switcher + Band TeFa/Ekskul + Slide-Over + `/masuk`) dan audit screenshot menunggu kuota panggilan MCP Figma pulih.

---

## 3. Aturan Desain Anti AI-Slop (Tetap Ketat)

1. **Palet Terkendali:** dominan latar terang/off-white (`#FAF9F6`, `#FFFFFF`, `#F3F4F1`) dan teks kontras tinggi (`#111827`, `#4B5563`, `#6B7280`). Satu aksen utama **Emerald Muhammadiyah (`#065F46` / `#064E3B`)** ditambah aksen halus **Emas Tua Muhammadiyah (`#92400E` / `#FDE68A`, porsi `<= 5%`)** khusus penanda Akreditasi A dan garis aksen tipis.
2. **Larangan Eksplisit:** gradasi neon/ungu-biru, gradient text, glowing orb, glassmorphism berlebihan (maks 1 scrim blur tipis saat overlay terbuka), emoji di badge/error, karakter em dash (`—`) di teks UI, panah dekoratif di setiap tombol, pil eyebrow di atas `<h1>`, blueprint grid dekoratif, dan pola klise kartu 3-kolom identik dengan ikon berkotak.
3. **Hindari Carditis:** gunakan alignment rapi, whitespace terstruktur, dan divider `1px #E5E7EB`. Shadow hanya pada lapisan yang benar-benar menimpa (*nimpa*): `Strip/StatsUnified`, `Left Overlay Drawer`, `Right Slide-Over`, dan `Overlay Modal /kelola`.
4. **Copywriting dan Data Asli:** pertahankan konten asli sekolah (**SPMB/PPDB**, **Kurikulum**, **Kalender Akademik**, **Ekstrakurikuler**, **Prestasi**) tanpa buzzword klise. Data yang belum dikonfirmasi tetap ditampilkan jujur melalui blok `EmptyNotice`.

---

## 4. Design Tokens dan Verifikasi Kontras WCAG AA

### 4.1 Palet Warna

| Token | Hex | Peran Utama |
|---|---|---|
| `Surface/Canvas` | `#FAF9F6` | Latar belakang utama halaman (off-white hangat) |
| `Surface/Paper` | `#FFFFFF` | TopBar, Drawer, Slide-Over, Modal, Strip statistik, panel form |
| `Surface/Subtle` | `#F3F4F1` | Latar blok Agenda sekunder, input form, blok `EmptyNotice` |
| `Text/Primary` | `#111827` | Judul dan teks utama |
| `Text/Secondary` | `#4B5563` | Paragraf dan deskripsi |
| `Text/Muted` | `#6B7280` | Metadata tanggal, keterangan kecil |
| `Border/Hairline` | `#E5E7EB` | Divider `1px` |
| `Border/Control` | `#64748B` | Border input dan tombol sekunder (WCAG 1.4.11 >= 3:1) |
| `Accent/Emerald-800` | `#065F46` | Aksen utama (tombol primer, penanda aktif, tab aktif) |
| `Accent/Emerald-900` | `#064E3B` | Hero scrim, panel TeFa & Ekskul, header Drawer/Slide-Over, Footer |
| `Accent/Emerald-50` | `#ECFDF5` | Highlight latar aktif |
| `Accent/Emerald-100` | `#D1FAE5` | Teks lembut di atas `#064E3B` |
| `Accent/Gold-800` | `#92400E` | Aksen emas tua `<= 5%` di atas latar terang (Akreditasi A, kicker) |
| `Accent/Gold-100` | `#FEF3C7` | Tint halus badge Akreditasi A / alert info |
| `Accent/Gold-200` | `#FDE68A` | Aksen emas lembut `<= 5%` di atas `#064E3B` |
| `Semantic/Error-700` | `#B91C1C` | Pesan dan border error validasi formulir |
| `Semantic/Error-50` | `#FEF2F2` | Latar field gagal validasi |

### 4.2 Hasil Pengukuran Kontras WCAG 2.x (Terhitung)

| Pasangan Warna | Rasio | Teks Normal (4.5:1) | Teks Besar (3.0:1) |
|---|---|---|---|
| `#111827` pada `#FAF9F6` | `16.85:1` | PASS | PASS |
| `#111827` pada `#FFFFFF` | `17.74:1` | PASS | PASS |
| `#4B5563` pada `#FAF9F6` | `7.18:1` | PASS | PASS |
| `#6B7280` pada `#FAF9F6` | `4.59:1` | PASS | PASS |
| `#065F46` pada `#FFFFFF` | `7.68:1` | PASS | PASS |
| `#FFFFFF` pada `#064E3B` | `9.72:1` | PASS | PASS |
| `#D1FAE5` pada `#064E3B` | `8.57:1` | PASS | PASS |
| `#92400E` pada `#FAF9F6` | `6.73:1` | PASS | PASS |
| `#92400E` pada `#FFFFFF` | `7.09:1` | PASS | PASS |
| `#92400E` pada `#FEF3C7` | `6.37:1` | PASS | PASS |
| `#FDE68A` pada `#064E3B` | `7.80:1` | PASS | PASS |
| `#FDE68A` pada `#0F172A` | `14.33:1` | PASS | PASS |
| `#B91C1C` pada `#FFFFFF` | `6.47:1` | PASS | PASS |
| `#64748B` pada `#FFFFFF` (border kontrol) | `4.76:1` | PASS (non-teks) | PASS |

### 4.3 Tipografi dan `tabular-nums`

- **Heading / Statistik:** `Plus Jakarta Sans` (700/800)
- **Body / Navigasi / Tabel / Form:** `Inter` (400/500/600/700)
- **Wajib `tabular-nums`** pada seluruh angka statistik, NPSN (`20328105`), nomor urut (`01` hingga `16`), nomor telepon (`0851-1363-4442`), tanggal terbit, dan pagination.

---

## 5. Arsitektur Interaksi v2 (Seluruh Layar & Overlay)

1. **TopBar Hybrid (`z-30`):** Logo Muhammadiyah + `SMK Mutusuka` kiri, 6 navigasi ringkas tengah desktop, label `Akreditasi A` (emas tua lembut `#92400E`/`#FEF3C7`) dan tombol **`Menu` + garis 3 (`≡`)** di pojok kanan atas (`>= 44×44px`).
2. **Left Overlay Drawer (`z-50`):** Muncul dari **kiri** menimpa layar di atas scrim (`#0F172A/54`), berisi header `#064E3B` bergaris bawah tipis `#FDE68A`, 6 menu utama (indikator aktif batang kiri `3px #065F46`), pintasan 4 Jurusan (membuka Right Slide-Over), panel status autentikasi Dashboard Pengurus, dan 5 medsos resmi. Focus trap + `Escape` + restore focus.
3. **Full-Bleed Layered Photo Hero (`/`):**
   - Foto resmi `https://mutusuka.sch.id/wp-content/uploads/2026/07/cropped-1.png` (`<img>` `fetchpriority="high"`, dimensi eksplisit, `object-fit: cover`, fallback `#064E3B` jujur bila offline).
   - Scrim directional `linear-gradient(98deg, rgba(6,78,59,0.94), rgba(15,23,42,0.84), rgba(15,23,42,0.62))`.
   - Kiri: meta teks bergaris kiri `#FDE68A`, `<h1>` **SMK Muhammadiyah 1 Surakarta**, deskripsi singkat, CTA `Informasi SPMB` & `Profil Sekolah`.
   - Kanan: **Interactive Highlight Switcher** (4 tab: `Visi`, `4 Jurusan`, `TeFa`, `SPMB`).
   - Bawah: **Strip 3 Angka Penting Terpadu** (`A` dengan garis aksen atas `#92400E`, `4`, `7`) menimpa tepi bawah Hero (`-mt-[54px]`, tiap sel bisa diklik).
4. **Master-Detail Split 4 Jurusan + Right Slide-Over (`/` & `/layanan`):**
   - Kiri: pemilih 4 Jurusan (`01` hingga `04`). Kanan: panel sorotan aktif dengan tombol **`Detail Lengkap`** (membuka **Right Slide-Over Panel** dari kanan) dan **`Tanya Jurusan Ini`** (navigasi ke `/kontak` dengan Subjek terisi otomatis).
5. **Band Kontras TeFa & 7 Ekstrakurikuler (`#064E3B`):**
   - `Bengkel Enduro (TeFa)` dan `Bengkel M-Top (UP)` di bagian atas.
   - 7 tombol ekstrakurikuler interaktif (`Hizbul Wathan`, `Tapak Suci`, `Bahasa Jepang`, `Musik/Band`, `Bulu Tangkis`, `Futsal`, `Safety Riding`) yang menampilkan deskripsi singkat saat diklik.
6. **Profil & Sarpras Interaktif (`/profil`):** pencarian real-time (`#sarpras-search`), ARIA tabs (`Gedung dan Ruang (16)` vs `Bengkel Praktik dan TeFa (6)`), dan panel detail ringkas saat ruang/bengkel diklik.
7. **Berita (`/berita`):** **7 berita terbit** (pagination 6 item/halaman: Halaman 1 dan 2), filter kategori, pencarian real-time, empty state dengan tombol reset, modal baca berita, dan tombol **`Salin Tautan`**.
8. **Agenda (`/agenda`):** tab interaktif **`Akan Datang`** vs **`Sudah Terlaksana`**.
9. **Kontak (`/kontak`):** embed Google Maps lazy-loaded + prefill Subjek dari jurusan + validasi per field tanpa emoji yang langsung masuk ke inbox `/kelola`.
10. **Alur `/masuk` → `/kelola`:** proteksi rute nyata (klik `/kelola` saat belum login diarahkan ke `/masuk`), tombol bantu `Isi Kredensial Demo Staf` khusus simulasi preview; di `/kelola` tersedia **Tambah Berita**, **Edit Berita** (modal prefilled), **Toggle `Terbitkan` / `Jadikan Draf` 1-klik**, **Hapus**, **Tandai sudah dibaca**, dan **Keluar**.
11. **Footer Wajib (`#064E3B`):** Tautan Terkait (`mutusuka.sch.id`, `muhammadiyahsolo.com`, `muhammadiyah.or.id`), disclaimer tugas kuliah, atribusi Logo Muhammadiyah (Wikimedia Commons, CC BY-SA 4.0), dan kredit foto hero (`mutusuka.sch.id`).
