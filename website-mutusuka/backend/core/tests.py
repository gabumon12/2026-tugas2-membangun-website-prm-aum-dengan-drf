"""Test suite REST API SMK Muhammadiyah 1 Surakarta (publik, validasi, auth, dan seed)."""
import io
import tempfile
from datetime import timedelta

from django.conf import settings
from django.contrib.auth import get_user_model
from django.core.cache import cache
from django.core.files.uploadedfile import SimpleUploadedFile
from django.core.management import call_command
from django.test import override_settings
from django.utils import timezone
from PIL import Image
from rest_framework import status
from rest_framework.test import APITestCase
from storages.backends.s3 import S3Storage

from config.settings import build_default_storage_config

from .models import (
    Agenda,
    Berita,
    Layanan,
    Pengurus,
    PesanMasuk,
    Profil,
    TautanTerkait,
)
from .serializers import build_media_url

User = get_user_model()


def _make_png(name: str = "sample.png", size: tuple[int, int] = (40, 40)) -> SimpleUploadedFile:
    buf = io.BytesIO()
    img = Image.new("RGB", size, color=(6, 95, 70))
    img.save(buf, format="PNG")
    buf.seek(0)
    return SimpleUploadedFile(name, buf.read(), content_type="image/png")


class _TempMediaTestCase(APITestCase):
    """Basis test dengan MEDIA_ROOT sementara dan cache throttle bersih."""

    def setUp(self):
        super().setUp()
        cache.clear()
        self._tmpdir = tempfile.TemporaryDirectory()
        self._media_override = override_settings(
            MEDIA_ROOT=self._tmpdir.name,
            PUBLIC_API_BASE_URL="",
        )
        self._media_override.enable()

    def tearDown(self):
        self._media_override.disable()
        self._tmpdir.cleanup()
        cache.clear()
        super().tearDown()


class PublicAPITests(_TempMediaTestCase):
    def setUp(self):
        super().setUp()
        self.now = timezone.now()
        self.profil = Profil.objects.create(
            nama="SMK Muhammadiyah 1 Surakarta",
            nama_singkat="SMK Mutusuka",
            jenis=Profil.JenisOrganisasi.AUM_PENDIDIKAN,
            organisasi_induk="PDM Kota Surakarta",
            npsn="20328105",
            status_sekolah="SMK Program Keunggulan",
            akreditasi="A",
            visi="Berakhlak mulia, Profesional, dan berwawasan global",
            misi="Belum tersedia (menunggu konfirmasi pihak sekolah)",
            gambar_hero=_make_png("hero.png"),
            angka_1_label="Akreditasi",
            angka_1_nilai="A",
            angka_2_label="Program Keahlian",
            angka_2_nilai="4",
            angka_3_label="Ekstrakurikuler",
            angka_3_nilai="7",
            sarana_gedung="Ruang Kepala Sekolah\nRuang Guru",
            sarana_praktik="Bengkel Praktik Siswa Pemesinan",
            tiktok="smk_mutusuka",
            instagram="smk_mutusuka",
            facebook="Smk Mutusuka",
            threads="smk_mutusuka",
            x_twitter="SMKMUTUSUKa",
        )
        self.pengurus = Pengurus.objects.create(
            nama="Pengurus Uji",
            jabatan="Koordinator",
            periode="2022–2027",
            urutan=1,
        )
        self.layanan_jurusan = Layanan.objects.create(
            nama="Teknik Mesin",
            kategori=Layanan.Kategori.JURUSAN,
            ringkasan="Program keahlian teknik pemesinan.",
            urutan=1,
        )
        self.layanan_ekskul = Layanan.objects.create(
            nama="Hizbul Wathan",
            kategori=Layanan.Kategori.EKSTRAKURIKULER,
            ringkasan="Gerakan kepanduan Muhammadiyah.",
            urutan=2,
        )
        self.tautan = TautanTerkait.objects.create(
            nama="PP Muhammadiyah",
            url="https://muhammadiyah.or.id/",
            urutan=1,
        )
        self.berita_pub = Berita.objects.create(
            judul="Pengumuman Resmi Sekolah",
            ringkasan="Ringkasan pengumuman.",
            isi="Isi pengumuman resmi tentang program keahlian.",
            tanggal_terbit=self.now - timedelta(hours=1),
            status_terbit=Berita.StatusTerbit.TERBIT,
        )
        self.berita_draft = Berita.objects.create(
            judul="Berita Draf Internal",
            ringkasan="Ringkasan draf.",
            isi="Isi draf belum tayang.",
            tanggal_terbit=self.now - timedelta(hours=2),
            status_terbit=Berita.StatusTerbit.DRAF,
        )
        self.berita_future = Berita.objects.create(
            judul="Berita Terjadwal Masa Depan",
            ringkasan="Ringkasan terjadwal.",
            isi="Isi berita belum waktunya tayang.",
            tanggal_terbit=self.now + timedelta(days=2),
            status_terbit=Berita.StatusTerbit.TERBIT,
        )

    def test_all_public_endpoints_return_200_and_profil_is_single_object(self):
        r_profil = self.client.get("/api/profil/")
        self.assertEqual(r_profil.status_code, status.HTTP_200_OK)
        self.assertIsInstance(r_profil.data, dict)
        self.assertEqual(r_profil.data["nama"], "SMK Muhammadiyah 1 Surakarta")
        self.assertEqual(r_profil.data["misi_list"], [])
        self.assertEqual(len(r_profil.data["angka_penting"]), 3)
        self.assertEqual(
            r_profil.data["sarana_gedung"], ["Ruang Kepala Sekolah", "Ruang Guru"]
        )
        self.assertEqual(
            r_profil.data["sarana_praktik"], ["Bengkel Praktik Siswa Pemesinan"]
        )
        self.assertEqual(
            set(r_profil.data["media_sosial"].keys()),
            {"tiktok", "instagram", "facebook", "threads", "x"},
        )
        self.assertTrue(
            r_profil.data["gambar_hero"].startswith("http://testserver/media/profil/")
        )

        with override_settings(PUBLIC_API_BASE_URL="https://api.example.com/"):
            r_pub_base = self.client.get("/api/profil/")
            self.assertEqual(r_pub_base.status_code, status.HTTP_200_OK)
            self.assertTrue(
                r_pub_base.data["gambar_hero"].startswith(
                    "https://api.example.com/media/profil/"
                )
            )

        for url in (
            "/api/pengurus/",
            "/api/layanan/",
            f"/api/layanan/{self.layanan_jurusan.slug}/",
            "/api/berita/",
            "/api/agenda/",
            "/api/tautan/",
            "/api/schema/",
            "/api/docs/",
        ):
            response = self.client.get(url)
            self.assertEqual(response.status_code, status.HTTP_200_OK, url)

    def test_layanan_category_filter_and_unknown_slug_404(self):
        response = self.client.get("/api/layanan/?kategori=jurusan")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]["slug"], self.layanan_jurusan.slug)
        self.assertEqual(
            response.data[0]["kategori_label"], "Jurusan / Program Keahlian"
        )

        not_found = self.client.get("/api/layanan/tidak-ada/")
        self.assertEqual(not_found.status_code, status.HTTP_404_NOT_FOUND)

    def test_berita_draft_and_future_hidden_from_list_and_404_on_detail(self):
        response = self.client.get("/api/berita/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        slugs = [item["slug"] for item in response.data["results"]]
        self.assertEqual(slugs, [self.berita_pub.slug])

        self.assertEqual(
            self.client.get(f"/api/berita/{self.berita_pub.slug}/").status_code,
            status.HTTP_200_OK,
        )
        self.assertEqual(
            self.client.get(f"/api/berita/{self.berita_draft.slug}/").status_code,
            status.HTTP_404_NOT_FOUND,
        )
        self.assertEqual(
            self.client.get(f"/api/berita/{self.berita_future.slug}/").status_code,
            status.HTTP_404_NOT_FOUND,
        )

    def test_berita_pagination_six_per_page_search_and_unique_slug(self):
        # Create 6 more published items (total 7 published including self.berita_pub)
        for idx in range(1, 7):
            extra_word = " robotika" if idx == 6 else ""
            Berita.objects.create(
                judul="Berita Tambahan" if idx in (1, 2) else f"Berita Seri {idx}",
                ringkasan=f"Ringkasan {idx}",
                isi=f"Konten berita nomor {idx}{extra_word}.",
                tanggal_terbit=self.now - timedelta(hours=idx + 2),
                status_terbit=Berita.StatusTerbit.TERBIT,
            )

        dup_slugs = list(
            Berita.objects.filter(judul="Berita Tambahan")
            .order_by("slug")
            .values_list("slug", flat=True)
        )
        self.assertEqual(dup_slugs, ["berita-tambahan", "berita-tambahan-2"])

        page_1 = self.client.get("/api/berita/")
        self.assertEqual(page_1.status_code, status.HTTP_200_OK)
        self.assertEqual(page_1.data["count"], 7)
        self.assertEqual(len(page_1.data["results"]), 6)
        self.assertIsNotNone(page_1.data["next"])

        page_2 = self.client.get("/api/berita/?page=2")
        self.assertEqual(page_2.status_code, status.HTTP_200_OK)
        self.assertEqual(len(page_2.data["results"]), 1)

        search_title = self.client.get("/api/berita/?search=Seri%204")
        self.assertEqual(search_title.status_code, status.HTTP_200_OK)
        self.assertEqual(search_title.data["count"], 1)

        search_body = self.client.get("/api/berita/?search=robotika")
        self.assertEqual(search_body.status_code, status.HTTP_200_OK)
        self.assertEqual(search_body.data["count"], 1)

    def test_agenda_filter_akan_datang_and_selesai_ordering(self):
        a_next_2 = Agenda.objects.create(
            nama_kegiatan="Agenda Mendatang 2",
            waktu_mulai=self.now + timedelta(days=5),
            tempat="Aula",
        )
        a_next_1 = Agenda.objects.create(
            nama_kegiatan="Agenda Mendatang 1",
            waktu_mulai=self.now + timedelta(days=1),
            tempat="Ruang SPMB",
        )
        a_past_old = Agenda.objects.create(
            nama_kegiatan="Agenda Selesai Lama",
            waktu_mulai=self.now - timedelta(days=7),
            tempat="Aula",
        )
        a_past_new = Agenda.objects.create(
            nama_kegiatan="Agenda Selesai Baru",
            waktu_mulai=self.now - timedelta(days=2),
            tempat="Aula",
        )

        upcoming = self.client.get("/api/agenda/?waktu=akan-datang")
        self.assertEqual(upcoming.status_code, status.HTTP_200_OK)
        self.assertEqual(
            [item["id"] for item in upcoming.data], [a_next_1.pk, a_next_2.pk]
        )

        past = self.client.get("/api/agenda/?waktu=selesai")
        self.assertEqual(past.status_code, status.HTTP_200_OK)
        self.assertEqual(
            [item["id"] for item in past.data], [a_past_new.pk, a_past_old.pk]
        )


class PesanPublikTests(_TempMediaTestCase):
    def setUp(self):
        super().setUp()
        self.valid_payload = {
            "nama": "Budi Santoso",
            "email": "budi@example.com",
            "subjek": "Informasi SPMB",
            "pesan": "Mohon informasi jadwal pendaftaran peserta didik baru tahun ajaran mendatang.",
        }

    def test_post_pesan_valid_returns_201_and_saves(self):
        response = self.client.post("/api/pesan/", self.valid_payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(PesanMasuk.objects.count(), 1)
        pesan = PesanMasuk.objects.first()
        self.assertEqual(pesan.nama, "Budi Santoso")
        self.assertFalse(pesan.sudah_dibaca)

    def test_post_pesan_invalid_returns_400_with_field_errors(self):
        response = self.client.post(
            "/api/pesan/",
            {
                "nama": "A",
                "email": "budi@example.com",
                "subjek": "Hi",
                "pesan": "Terlalu pendek",
            },
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("nama", response.data)
        self.assertIn("subjek", response.data)
        self.assertIn("pesan", response.data)
        self.assertEqual(PesanMasuk.objects.count(), 0)

    def test_post_pesan_throttle_blocks_sixth_request_with_429(self):
        for i in range(5):
            response = self.client.post("/api/pesan/", self.valid_payload, format="json")
            self.assertEqual(
                response.status_code, status.HTTP_201_CREATED, f"request ke-{i + 1}"
            )
        blocked = self.client.post("/api/pesan/", self.valid_payload, format="json")
        self.assertEqual(blocked.status_code, status.HTTP_429_TOO_MANY_REQUESTS)


class StaffKelolaAPITests(_TempMediaTestCase):
    def setUp(self):
        super().setUp()
        self.now = timezone.now()
        self.non_staff = User.objects.create_user(
            username="siswa_biasa", password="PasswordAman123!"
        )
        self.staff = User.objects.create_user(
            username="staf_mutusuka", password="PasswordAman123!", is_staff=True
        )
        self.berita_draft = Berita.objects.create(
            judul="Draf Internal Staf",
            ringkasan="Ringkasan draf.",
            isi="Isi draf.",
            tanggal_terbit=self.now - timedelta(hours=1),
            status_terbit=Berita.StatusTerbit.DRAF,
        )
        self.berita_future = Berita.objects.create(
            judul="Berita Masa Depan Staf",
            ringkasan="Ringkasan masa depan.",
            isi="Isi masa depan.",
            tanggal_terbit=self.now + timedelta(days=3),
            status_terbit=Berita.StatusTerbit.TERBIT,
        )

    def _obtain_tokens(self, username: str, password: str) -> dict:
        response = self.client.post(
            "/api/auth/token/",
            {"username": username, "password": password},
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        return response.data

    def test_kelola_endpoints_require_auth_and_staff_role(self):
        self.assertEqual(
            self.client.get("/api/kelola/berita/").status_code,
            status.HTTP_401_UNAUTHORIZED,
        )
        self.assertEqual(
            self.client.get("/api/kelola/pesan/").status_code,
            status.HTTP_401_UNAUTHORIZED,
        )

        tokens = self._obtain_tokens("siswa_biasa", "PasswordAman123!")
        refresh_resp = self.client.post(
            "/api/auth/token/refresh/",
            {"refresh": tokens["refresh"]},
            format="json",
        )
        self.assertEqual(refresh_resp.status_code, status.HTTP_200_OK)
        self.assertIn("access", refresh_resp.data)

        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {tokens['access']}")
        self.assertEqual(
            self.client.get("/api/kelola/berita/").status_code,
            status.HTTP_403_FORBIDDEN,
        )
        self.assertEqual(
            self.client.get("/api/kelola/pesan/").status_code,
            status.HTTP_403_FORBIDDEN,
        )

    def test_staff_can_crud_berita_including_drafts_and_image_validation(self):
        tokens = self._obtain_tokens("staf_mutusuka", "PasswordAman123!")
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {tokens['access']}")

        list_resp = self.client.get("/api/kelola/berita/")
        self.assertEqual(list_resp.status_code, status.HTTP_200_OK)
        self.assertEqual(len(list_resp.data), 2)

        create_resp = self.client.post(
            "/api/kelola/berita/",
            {
                "judul": "Berita Baru Dengan Sampul",
                "ringkasan": "Ringkasan berita baru.",
                "isi": "Isi berita baru bergambar.",
                "tanggal_terbit": self.now.isoformat(),
                "status_terbit": Berita.StatusTerbit.DRAF,
                "gambar_sampul": _make_png("sampul.png"),
            },
            format="multipart",
        )
        self.assertEqual(create_resp.status_code, status.HTTP_201_CREATED)
        self.assertTrue(
            create_resp.data["gambar_sampul"].startswith(
                "http://testserver/media/berita/"
            )
        )
        berita_id = create_resp.data["id"]

        oversize = SimpleUploadedFile(
            "terlalu-besar.png",
            b"\x89PNG\r\n\x1a\n" + (b"0" * (4 * 1024 * 1024 + 10)),
            content_type="image/png",
        )
        big_resp = self.client.post(
            "/api/kelola/berita/",
            {
                "judul": "Berita Gambar Besar",
                "ringkasan": "Ringkasan",
                "isi": "Isi",
                "status_terbit": Berita.StatusTerbit.DRAF,
                "gambar_sampul": oversize,
            },
            format="multipart",
        )
        self.assertEqual(big_resp.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("gambar_sampul", big_resp.data)

        patch_resp = self.client.patch(
            f"/api/kelola/berita/{berita_id}/",
            {"judul": "Berita Telah Diperbarui"},
            format="json",
        )
        self.assertEqual(patch_resp.status_code, status.HTTP_200_OK)
        self.assertEqual(patch_resp.data["judul"], "Berita Telah Diperbarui")

        del_resp = self.client.delete(f"/api/kelola/berita/{berita_id}/")
        self.assertEqual(del_resp.status_code, status.HTTP_204_NO_CONTENT)
        self.assertFalse(Berita.objects.filter(pk=berita_id).exists())

    def test_kelola_pesan_allows_get_and_patch_sudah_dibaca_only_and_rejects_post_put_delete(
        self,
    ):
        older = PesanMasuk.objects.create(
            nama="Pengirim Lama",
            email="lama@example.com",
            subjek="Pertanyaan Lama",
            pesan="Pesan lama yang panjangnya lebih dari dua puluh karakter.",
        )
        newer = PesanMasuk.objects.create(
            nama="Pengirim Baru",
            email="baru@example.com",
            subjek="Pertanyaan Baru",
            pesan="Pesan baru yang panjangnya lebih dari dua puluh karakter.",
        )

        tokens = self._obtain_tokens("staf_mutusuka", "PasswordAman123!")
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {tokens['access']}")

        list_resp = self.client.get("/api/kelola/pesan/")
        self.assertEqual(list_resp.status_code, status.HTTP_200_OK)
        self.assertEqual([item["id"] for item in list_resp.data], [newer.pk, older.pk])

        patch_resp = self.client.patch(
            f"/api/kelola/pesan/{newer.pk}/",
            {"sudah_dibaca": True, "pesan": "Upaya mengubah isi pesan."},
            format="json",
        )
        self.assertEqual(patch_resp.status_code, status.HTTP_200_OK)
        self.assertTrue(patch_resp.data["sudah_dibaca"])
        self.assertEqual(patch_resp.data["pesan"], newer.pesan)

        self.assertEqual(
            self.client.post(
                "/api/kelola/pesan/",
                {
                    "nama": "Tidak Boleh",
                    "email": "no@example.com",
                    "subjek": "Ditolak",
                    "pesan": "Pesan tidak boleh dibuat lewat endpoint kelola.",
                },
                format="json",
            ).status_code,
            status.HTTP_405_METHOD_NOT_ALLOWED,
        )
        self.assertEqual(
            self.client.put(
                f"/api/kelola/pesan/{newer.pk}/",
                {"sudah_dibaca": False},
                format="json",
            ).status_code,
            status.HTTP_405_METHOD_NOT_ALLOWED,
        )
        self.assertEqual(
            self.client.delete(f"/api/kelola/pesan/{newer.pk}/").status_code,
            status.HTTP_405_METHOD_NOT_ALLOWED,
        )


class SeedDataCommandTests(_TempMediaTestCase):
    def test_seed_data_command_is_idempotent_with_real_mutusuka_data(self):
        call_command("seed_data", stdout=io.StringIO())
        call_command("seed_data", stdout=io.StringIO())

        self.assertEqual(Profil.objects.count(), 1)
        self.assertEqual(Pengurus.objects.count(), 1)
        self.assertEqual(Pengurus.objects.first().nama, "Joko Harinto, S.Pd.")
        self.assertEqual(Layanan.objects.count(), 13)
        self.assertEqual(Berita.objects.count(), 8)
        self.assertEqual(Berita.objects.terbit().count(), 7)
        self.assertEqual(Agenda.objects.count(), 4)
        self.assertEqual(TautanTerkait.objects.count(), 3)

        r_profil = self.client.get("/api/profil/")
        self.assertEqual(r_profil.status_code, status.HTTP_200_OK)
        self.assertEqual(len(r_profil.data["sarana_gedung"]), 16)
        self.assertEqual(len(r_profil.data["sarana_praktik"]), 6)
        self.assertEqual(len(r_profil.data["misi_list"]), 6)
        self.assertIn("1 Januari 1963", r_profil.data["sejarah"])
        self.assertIn("Tegar Aziz Azahra", r_profil.data["prestasi_catatan"])
        self.assertEqual(
            r_profil.data["media_sosial"]["facebook"],
            "https://www.facebook.com/share/1AEmSqscSG/",
        )

        r_layanan = self.client.get("/api/layanan/")
        self.assertEqual(r_layanan.status_code, status.HTTP_200_OK)
        self.assertEqual(len(r_layanan.data), 13)


class ProductionConfigTests(_TempMediaTestCase):
    def test_default_storage_falls_back_to_filesystem_when_bucket_unset(self):
        cfg = build_default_storage_config({})
        self.assertEqual(
            cfg, {"BACKEND": "django.core.files.storage.FileSystemStorage"}
        )

    def test_s3_storage_config_activates_and_builds_public_https_url(self):
        cfg = build_default_storage_config(
            {
                "STORAGE_BUCKET_NAME": "mutusuka-media",
                "STORAGE_ACCESS_KEY_ID": "test-access-key",
                "STORAGE_SECRET_ACCESS_KEY": "test-secret-key",
                "STORAGE_ENDPOINT_URL": "https://proj.supabase.co/storage/v1/s3",
                "STORAGE_REGION_NAME": "ap-southeast-1",
                "STORAGE_CUSTOM_DOMAIN": "proj.supabase.co/storage/v1/object/public/mutusuka-media",
                "STORAGE_ADDRESSING_STYLE": "path",
                "STORAGE_QUERYSTRING_AUTH": "False",
            }
        )
        self.assertEqual(cfg["BACKEND"], "storages.backends.s3.S3Storage")
        options = cfg["OPTIONS"]
        self.assertFalse(options["querystring_auth"])
        self.assertEqual(options["addressing_style"], "path")
        self.assertIsNone(options["default_acl"])

        storage = S3Storage(**options)
        public_url = storage.url("berita/sampul.png")
        self.assertEqual(
            public_url,
            "https://proj.supabase.co/storage/v1/object/public/mutusuka-media/berita/sampul.png",
        )

        class _DummyFile:
            url = public_url

        with override_settings(PUBLIC_API_BASE_URL="https://api.example.com"):
            self.assertEqual(build_media_url(_DummyFile()), public_url)

    def test_proxy_throttle_separates_clients_when_num_proxies_is_one(self):
        payload = {
            "nama": "Pengirim Proxy",
            "email": "proxy@example.com",
            "subjek": "Uji Proxy Throttle",
            "pesan": "Pesan uji untuk memastikan throttle membaca IP asli di belakang proxy.",
        }
        with override_settings(
            REST_FRAMEWORK={**settings.REST_FRAMEWORK, "NUM_PROXIES": 1}
        ):
            for i in range(5):
                resp = self.client.post(
                    "/api/pesan/",
                    payload,
                    format="json",
                    REMOTE_ADDR="10.0.0.1",
                    HTTP_X_FORWARDED_FOR="203.0.113.10",
                )
                self.assertEqual(
                    resp.status_code, status.HTTP_201_CREATED, f"client1 req {i + 1}"
                )

            blocked = self.client.post(
                "/api/pesan/",
                payload,
                format="json",
                REMOTE_ADDR="10.0.0.1",
                HTTP_X_FORWARDED_FOR="203.0.113.10",
            )
            self.assertEqual(blocked.status_code, status.HTTP_429_TOO_MANY_REQUESTS)

            other_client = self.client.post(
                "/api/pesan/",
                payload,
                format="json",
                REMOTE_ADDR="10.0.0.1",
                HTTP_X_FORWARDED_FOR="203.0.113.20",
            )
            self.assertEqual(other_client.status_code, status.HTTP_201_CREATED)
