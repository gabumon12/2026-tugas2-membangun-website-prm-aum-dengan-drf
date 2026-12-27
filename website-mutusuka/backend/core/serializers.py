"""Serializer DRF dan validasi data untuk REST API SMK Muhammadiyah 1 Surakarta."""
from django.conf import settings
from rest_framework import serializers

from .models import (
    Agenda,
    Berita,
    Layanan,
    Pengurus,
    PesanMasuk,
    Profil,
    TautanTerkait,
)

MAX_IMAGE_SIZE_BYTES = 4 * 1024 * 1024  # 4 MB


def build_media_url(file_field, request=None) -> str | None:
    """Bangun URL absolut media yang aman dipakai browser maupun SSR Docker."""
    if not file_field:
        return None
    raw_url = file_field.url
    if raw_url.startswith(("http://", "https://")):
        return raw_url
    public_base = getattr(settings, "PUBLIC_API_BASE_URL", "").strip().rstrip("/")
    if public_base:
        return f"{public_base}{raw_url}"
    if request is not None:
        return request.build_absolute_uri(raw_url)
    return raw_url


def _split_lines(value: str) -> list[str]:
    return [line.strip() for line in (value or "").splitlines() if line.strip()]


def validate_image_size(image) -> None:
    """Pastikan ukuran file gambar tidak melebihi 4 MB."""
    if image is not None and image.size > MAX_IMAGE_SIZE_BYTES:
        raise serializers.ValidationError("Ukuran gambar maksimal 4 MB.")


class ProfilSerializer(serializers.ModelSerializer):
    gambar_hero = serializers.SerializerMethodField()
    misi_list = serializers.SerializerMethodField()
    angka_penting = serializers.SerializerMethodField()
    sarana_gedung = serializers.SerializerMethodField()
    sarana_praktik = serializers.SerializerMethodField()
    media_sosial = serializers.SerializerMethodField()

    class Meta:
        model = Profil
        fields = (
            "nama",
            "nama_singkat",
            "jenis",
            "organisasi_induk",
            "npsn",
            "status_sekolah",
            "akreditasi",
            "tagline",
            "tentang",
            "sejarah",
            "visi",
            "misi",
            "misi_list",
            "alamat",
            "telepon",
            "email",
            "jam_layanan",
            "gambar_hero",
            "angka_penting",
            "sarana_gedung",
            "sarana_praktik",
            "prestasi_catatan",
            "media_sosial",
        )

    def get_gambar_hero(self, obj: Profil) -> str | None:
        return build_media_url(obj.gambar_hero, self.context.get("request"))

    def get_misi_list(self, obj: Profil) -> list[str]:
        raw = (obj.misi or "").strip()
        if not raw or raw.lower().startswith("belum tersedia"):
            return []
        return _split_lines(raw)

    def get_angka_penting(self, obj: Profil) -> list[dict[str, str]]:
        pairs = (
            (obj.angka_1_label, obj.angka_1_nilai),
            (obj.angka_2_label, obj.angka_2_nilai),
            (obj.angka_3_label, obj.angka_3_nilai),
        )
        return [
            {"label": label.strip(), "nilai": nilai.strip()}
            for label, nilai in pairs
            if (label and label.strip()) or (nilai and nilai.strip())
        ]

    def get_sarana_gedung(self, obj: Profil) -> list[str]:
        return _split_lines(obj.sarana_gedung)

    def get_sarana_praktik(self, obj: Profil) -> list[str]:
        return _split_lines(obj.sarana_praktik)

    def get_media_sosial(self, obj: Profil) -> dict[str, str]:
        return {
            "tiktok": obj.tiktok,
            "instagram": obj.instagram,
            "facebook": obj.facebook,
            "threads": obj.threads,
            "x": obj.x_twitter,
        }


class PengurusSerializer(serializers.ModelSerializer):
    foto = serializers.SerializerMethodField()

    class Meta:
        model = Pengurus
        fields = ("id", "nama", "jabatan", "periode", "foto", "urutan")

    def get_foto(self, obj: Pengurus) -> str | None:
        return build_media_url(obj.foto, self.context.get("request"))


class LayananSerializer(serializers.ModelSerializer):
    kategori_label = serializers.CharField(source="get_kategori_display", read_only=True)
    gambar = serializers.SerializerMethodField()

    class Meta:
        model = Layanan
        fields = (
            "id",
            "nama",
            "slug",
            "kategori",
            "kategori_label",
            "ringkasan",
            "deskripsi",
            "gambar",
            "urutan",
        )

    def get_gambar(self, obj: Layanan) -> str | None:
        return build_media_url(obj.gambar, self.context.get("request"))


class BeritaSerializer(serializers.ModelSerializer):
    gambar_sampul = serializers.SerializerMethodField()

    class Meta:
        model = Berita
        fields = (
            "id",
            "judul",
            "slug",
            "ringkasan",
            "isi",
            "gambar_sampul",
            "tanggal_terbit",
            "status_terbit",
        )

    def get_gambar_sampul(self, obj: Berita) -> str | None:
        return build_media_url(obj.gambar_sampul, self.context.get("request"))


class BeritaKelolaSerializer(serializers.ModelSerializer):
    gambar_sampul = serializers.ImageField(required=False, allow_null=True)

    class Meta:
        model = Berita
        fields = (
            "id",
            "judul",
            "slug",
            "ringkasan",
            "isi",
            "gambar_sampul",
            "tanggal_terbit",
            "status_terbit",
        )
        read_only_fields = ("id", "slug")

    def validate_judul(self, value: str) -> str:
        cleaned = value.strip()
        if len(cleaned) < 3:
            raise serializers.ValidationError("Judul berita minimal 3 karakter.")
        return cleaned

    def validate_gambar_sampul(self, value):
        validate_image_size(value)
        return value

    def to_representation(self, instance: Berita):
        data = super().to_representation(instance)
        data["gambar_sampul"] = build_media_url(
            instance.gambar_sampul, self.context.get("request")
        )
        return data


class AgendaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Agenda
        fields = ("id", "nama_kegiatan", "waktu_mulai", "tempat", "keterangan")


class TautanTerkaitSerializer(serializers.ModelSerializer):
    class Meta:
        model = TautanTerkait
        fields = ("id", "nama", "url", "urutan")


class PesanMasukCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = PesanMasuk
        fields = ("id", "nama", "email", "subjek", "pesan", "waktu_kirim")
        read_only_fields = ("id", "waktu_kirim")

    def validate_nama(self, value: str) -> str:
        cleaned = value.strip()
        if len(cleaned) < 2:
            raise serializers.ValidationError("Nama minimal 2 karakter.")
        return cleaned

    def validate_subjek(self, value: str) -> str:
        cleaned = value.strip()
        if len(cleaned) < 4:
            raise serializers.ValidationError("Subjek minimal 4 karakter.")
        return cleaned

    def validate_pesan(self, value: str) -> str:
        cleaned = value.strip()
        if len(cleaned) < 20:
            raise serializers.ValidationError("Pesan minimal 20 karakter.")
        return cleaned


class PesanMasukKelolaSerializer(serializers.ModelSerializer):
    class Meta:
        model = PesanMasuk
        fields = (
            "id",
            "nama",
            "email",
            "subjek",
            "pesan",
            "waktu_kirim",
            "sudah_dibaca",
        )
        read_only_fields = ("id", "nama", "email", "subjek", "pesan", "waktu_kirim")
