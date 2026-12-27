"""Kustomisasi panel Django Admin untuk website SMK Muhammadiyah 1 Surakarta."""
from django.contrib import admin

from .models import (
    Agenda,
    Berita,
    Layanan,
    Pengurus,
    PesanMasuk,
    Profil,
    TautanTerkait,
)

admin.site.site_header = "Admin Website SMK Muhammadiyah 1 Surakarta"
admin.site.site_title = "Admin SMK Mutusuka"
admin.site.index_title = "Pengelolaan Konten Website SMK Muhammadiyah 1 Surakarta"


@admin.register(Profil)
class ProfilAdmin(admin.ModelAdmin):
    list_display = (
        "nama",
        "nama_singkat",
        "jenis",
        "organisasi_induk",
        "npsn",
        "akreditasi",
    )
    fieldsets = (
        (
            "Identitas Sekolah",
            {
                "fields": (
                    "nama",
                    "nama_singkat",
                    "jenis",
                    "organisasi_induk",
                    "npsn",
                    "status_sekolah",
                    "akreditasi",
                    "tagline",
                    "gambar_hero",
                )
            },
        ),
        (
            "Profil & Visi Misi",
            {
                "fields": (
                    "tentang",
                    "sejarah",
                    "visi",
                    "misi",
                    "prestasi_catatan",
                )
            },
        ),
        (
            "Tiga Angka Penting",
            {
                "fields": (
                    ("angka_1_label", "angka_1_nilai"),
                    ("angka_2_label", "angka_2_nilai"),
                    ("angka_3_label", "angka_3_nilai"),
                )
            },
        ),
        (
            "Sarana & Prasarana",
            {
                "fields": (
                    "sarana_gedung",
                    "sarana_praktik",
                )
            },
        ),
        (
            "Kontak & Layanan",
            {
                "fields": (
                    "alamat",
                    "telepon",
                    "email",
                    "jam_layanan",
                )
            },
        ),
        (
            "Media Sosial",
            {
                "fields": (
                    "tiktok",
                    "instagram",
                    "facebook",
                    "threads",
                    "x_twitter",
                )
            },
        ),
    )

    def has_add_permission(self, request):
        return not Profil.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False

    def get_actions(self, request):
        actions = super().get_actions(request)
        actions.pop("delete_selected", None)
        return actions


@admin.register(Pengurus)
class PengurusAdmin(admin.ModelAdmin):
    list_display = ("nama", "jabatan", "periode", "urutan")
    list_editable = ("urutan",)
    search_fields = ("nama", "jabatan", "periode")
    ordering = ("urutan", "id")


@admin.register(Layanan)
class LayananAdmin(admin.ModelAdmin):
    list_display = ("nama", "kategori", "slug", "urutan")
    list_filter = ("kategori",)
    list_editable = ("urutan",)
    search_fields = ("nama", "slug", "ringkasan", "deskripsi")
    prepopulated_fields = {"slug": ("nama",)}
    ordering = ("urutan", "id")


@admin.register(Berita)
class BeritaAdmin(admin.ModelAdmin):
    list_display = ("judul", "status_terbit", "tanggal_terbit", "slug")
    list_filter = ("status_terbit", "tanggal_terbit")
    search_fields = ("judul", "slug", "ringkasan", "isi")
    prepopulated_fields = {"slug": ("judul",)}
    date_hierarchy = "tanggal_terbit"
    ordering = ("-tanggal_terbit", "-id")


@admin.register(Agenda)
class AgendaAdmin(admin.ModelAdmin):
    list_display = ("nama_kegiatan", "waktu_mulai", "tempat")
    list_filter = ("waktu_mulai",)
    search_fields = ("nama_kegiatan", "tempat", "keterangan")
    date_hierarchy = "waktu_mulai"
    ordering = ("waktu_mulai", "id")


@admin.register(PesanMasuk)
class PesanMasukAdmin(admin.ModelAdmin):
    list_display = ("subjek", "nama", "email", "waktu_kirim", "sudah_dibaca")
    list_filter = ("sudah_dibaca", "waktu_kirim")
    search_fields = ("nama", "email", "subjek", "pesan")
    readonly_fields = (
        "nama",
        "email",
        "subjek",
        "pesan",
        "waktu_kirim",
        "sudah_dibaca",
    )
    ordering = ("-waktu_kirim", "-id")

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False

    def has_delete_permission(self, request, obj=None):
        return False

    def get_actions(self, request):
        actions = super().get_actions(request)
        actions.pop("delete_selected", None)
        return actions


@admin.register(TautanTerkait)
class TautanTerkaitAdmin(admin.ModelAdmin):
    list_display = ("nama", "url", "urutan")
    list_editable = ("urutan",)
    search_fields = ("nama", "url")
    ordering = ("urutan", "id")
