"""Model data inti website SMK Muhammadiyah 1 Surakarta (SMK Mutusuka)."""
from django.core.exceptions import ValidationError
from django.db import models
from django.utils import timezone
from django.utils.text import slugify


def generate_unique_slug(
    instance: models.Model,
    source_value: str,
    slug_field: str = "slug",
    max_length: int = 220,
) -> str:
    """Bangun slug unik dari source_value tanpa bertabrakan dengan baris lain."""
    base_slug = slugify(source_value or "") or "item"
    base_slug = base_slug[:max_length].rstrip("-") or "item"

    qs = instance.__class__._default_manager.all()
    if instance.pk is not None:
        qs = qs.exclude(pk=instance.pk)

    candidate = base_slug
    counter = 2
    while qs.filter(**{slug_field: candidate}).exists():
        suffix = f"-{counter}"
        trimmed = base_slug[: max_length - len(suffix)].rstrip("-") or "item"
        candidate = f"{trimmed}{suffix}"
        counter += 1

    return candidate


class BeritaQuerySet(models.QuerySet):
    """QuerySet khusus untuk memfilter berita yang sudah layak tayang publik."""

    def terbit(self):
        return self.filter(
            status_terbit=Berita.StatusTerbit.TERBIT,
            tanggal_terbit__lte=timezone.now(),
        )


class BeritaManager(models.Manager):
    """Custom manager untuk model Berita."""

    def get_queryset(self):
        return BeritaQuerySet(self.model, using=self._db)

    def terbit(self):
        return self.get_queryset().terbit()


class Profil(models.Model):
    """Profil singleton organisasi (hanya boleh ada satu baris)."""

    class JenisOrganisasi(models.TextChoices):
        PRM = "PRM", "PRM"
        AUM_PENDIDIKAN = "AUM pendidikan", "AUM pendidikan"
        AUM_KESEHATAN = "AUM kesehatan", "AUM kesehatan"
        AUM_SOSIAL = "AUM sosial", "AUM sosial"
        AUM_EKONOMI = "AUM ekonomi", "AUM ekonomi"
        AUM_LAINNYA = "AUM lainnya", "AUM lainnya"

    nama = models.CharField("Nama Organisasi", max_length=200)
    nama_singkat = models.CharField("Nama Singkat", max_length=80)
    jenis = models.CharField(
        "Jenis Organisasi",
        max_length=30,
        choices=JenisOrganisasi.choices,
        default=JenisOrganisasi.AUM_PENDIDIKAN,
    )
    organisasi_induk = models.CharField("Organisasi Induk", max_length=200)
    npsn = models.CharField("NPSN", max_length=20, blank=True, default="")
    status_sekolah = models.CharField(
        "Status Sekolah", max_length=120, blank=True, default=""
    )
    akreditasi = models.CharField("Akreditasi", max_length=20, blank=True, default="")
    tagline = models.CharField("Tagline", max_length=255, blank=True, default="")
    tentang = models.TextField("Tentang", blank=True, default="")
    sejarah = models.TextField("Sejarah", blank=True, default="")
    visi = models.TextField("Visi", blank=True, default="")
    misi = models.TextField(
        "Misi",
        blank=True,
        default="",
        help_text="Satu misi per baris.",
    )
    alamat = models.TextField("Alamat", blank=True, default="")
    telepon = models.CharField("Telepon", max_length=50, blank=True, default="")
    email = models.EmailField("Email", blank=True, default="")
    jam_layanan = models.CharField(
        "Jam Layanan", max_length=160, blank=True, default=""
    )
    gambar_hero = models.ImageField(
        "Gambar Utama (Hero)", upload_to="profil/", blank=True, null=True
    )
    angka_1_label = models.CharField(
        "Label Angka Penting 1", max_length=80, blank=True, default=""
    )
    angka_1_nilai = models.CharField(
        "Nilai Angka Penting 1", max_length=40, blank=True, default=""
    )
    angka_2_label = models.CharField(
        "Label Angka Penting 2", max_length=80, blank=True, default=""
    )
    angka_2_nilai = models.CharField(
        "Nilai Angka Penting 2", max_length=40, blank=True, default=""
    )
    angka_3_label = models.CharField(
        "Label Angka Penting 3", max_length=80, blank=True, default=""
    )
    angka_3_nilai = models.CharField(
        "Nilai Angka Penting 3", max_length=40, blank=True, default=""
    )
    sarana_gedung = models.TextField(
        "Sarana Gedung & Ruang",
        blank=True,
        default="",
        help_text="Satu ruangan/gedung per baris.",
    )
    sarana_praktik = models.TextField(
        "Sarana Praktik & Bengkel",
        blank=True,
        default="",
        help_text="Satu bengkel/unit praktik per baris.",
    )
    prestasi_catatan = models.TextField(
        "Catatan Prestasi", blank=True, default=""
    )
    tiktok = models.CharField("TikTok", max_length=100, blank=True, default="")
    instagram = models.CharField("Instagram", max_length=100, blank=True, default="")
    facebook = models.CharField("Facebook", max_length=100, blank=True, default="")
    threads = models.CharField("Threads", max_length=100, blank=True, default="")
    x_twitter = models.CharField("X (Twitter)", max_length=100, blank=True, default="")

    class Meta:
        verbose_name = "Profil Organisasi"
        verbose_name_plural = "Profil Organisasi"

    def clean(self):
        super().clean()
        if not self.pk and Profil.objects.exists():
            raise ValidationError("Hanya boleh ada satu data Profil organisasi.")

    def save(self, *args, **kwargs):
        if not self.pk and Profil.objects.exists():
            raise ValidationError("Hanya boleh ada satu data Profil organisasi.")
        return super().save(*args, **kwargs)

    def __str__(self) -> str:
        return self.nama


class Pengurus(models.Model):
    """Susunan pengurus atau pimpinan organisasi."""

    nama = models.CharField("Nama", max_length=160)
    jabatan = models.CharField("Jabatan", max_length=160)
    periode = models.CharField(
        "Periode", max_length=40, help_text="Contoh: 2022–2027"
    )
    foto = models.ImageField("Foto", upload_to="pengurus/", blank=True, null=True)
    urutan = models.PositiveIntegerField("Urutan Tampil", default=1)

    class Meta:
        ordering = ["urutan", "id"]
        verbose_name = "Pengurus"
        verbose_name_plural = "Pengurus"

    def __str__(self) -> str:
        return f"{self.nama} ({self.jabatan})"


class Layanan(models.Model):
    """Layanan atau program: jurusan, ekstrakurikuler, dan unit produksi/TeFa."""

    class Kategori(models.TextChoices):
        JURUSAN = "jurusan", "Jurusan / Program Keahlian"
        EKSTRAKURIKULER = "ekstrakurikuler", "Ekstrakurikuler"
        UNIT_PRODUKSI = "unit_produksi", "Unit Produksi / TeFa"

    nama = models.CharField("Nama Layanan / Program", max_length=180)
    slug = models.SlugField("Slug", max_length=220, unique=True, blank=True)
    kategori = models.CharField(
        "Kategori",
        max_length=30,
        choices=Kategori.choices,
        default=Kategori.JURUSAN,
        db_index=True,
    )
    ringkasan = models.TextField("Ringkasan")
    deskripsi = models.TextField("Deskripsi Lengkap", blank=True, default="")
    gambar = models.ImageField("Gambar", upload_to="layanan/", blank=True, null=True)
    urutan = models.PositiveIntegerField("Urutan Tampil", default=1)

    class Meta:
        ordering = ["urutan", "id"]
        verbose_name = "Layanan / Program"
        verbose_name_plural = "Layanan / Program"

    def save(self, *args, **kwargs):
        self.slug = generate_unique_slug(self, self.slug or self.nama, max_length=220)
        return super().save(*args, **kwargs)

    def __str__(self) -> str:
        return self.nama


class Berita(models.Model):
    """Berita atau pengumuman organisasi dengan status terbit dan tanggal tayang."""

    class StatusTerbit(models.TextChoices):
        DRAF = "draf", "Draf"
        TERBIT = "terbit", "Terbit"

    judul = models.CharField("Judul", max_length=220)
    slug = models.SlugField("Slug", max_length=240, unique=True, blank=True)
    ringkasan = models.TextField("Ringkasan")
    isi = models.TextField("Isi Berita")
    gambar_sampul = models.ImageField(
        "Gambar Sampul", upload_to="berita/", blank=True, null=True
    )
    tanggal_terbit = models.DateTimeField(
        "Tanggal Terbit", default=timezone.now, db_index=True
    )
    status_terbit = models.CharField(
        "Status Terbit",
        max_length=16,
        choices=StatusTerbit.choices,
        default=StatusTerbit.DRAF,
        db_index=True,
    )

    objects = BeritaManager()

    class Meta:
        ordering = ["-tanggal_terbit", "-id"]
        verbose_name = "Berita"
        verbose_name_plural = "Berita"

    def save(self, *args, **kwargs):
        self.slug = generate_unique_slug(self, self.slug or self.judul, max_length=240)
        return super().save(*args, **kwargs)

    def __str__(self) -> str:
        return self.judul


class Agenda(models.Model):
    """Agenda kegiatan organisasi."""

    nama_kegiatan = models.CharField("Nama Kegiatan", max_length=220)
    waktu_mulai = models.DateTimeField("Waktu Mulai", db_index=True)
    tempat = models.CharField("Tempat", max_length=220)
    keterangan = models.TextField("Keterangan", blank=True, default="")

    class Meta:
        ordering = ["waktu_mulai", "id"]
        verbose_name = "Agenda"
        verbose_name_plural = "Agenda"

    def __str__(self) -> str:
        return self.nama_kegiatan


class PesanMasuk(models.Model):
    """Pesan dari masyarakat melalui formulir kontak publik."""

    nama = models.CharField("Nama Pengirim", max_length=160)
    email = models.EmailField("Email Pengirim")
    subjek = models.CharField("Subjek", max_length=200)
    pesan = models.TextField("Isi Pesan")
    waktu_kirim = models.DateTimeField("Waktu Kirim", auto_now_add=True, db_index=True)
    sudah_dibaca = models.BooleanField("Sudah Dibaca", default=False, db_index=True)

    class Meta:
        ordering = ["-waktu_kirim", "-id"]
        verbose_name = "Pesan Masuk"
        verbose_name_plural = "Pesan Masuk"

    def __str__(self) -> str:
        return f"{self.subjek} - {self.nama}"


class TautanTerkait(models.Model):
    """Tautan terkait resmi organisasi (sekolah, PDM, PP Muhammadiyah)."""

    nama = models.CharField("Nama Tautan", max_length=180)
    url = models.URLField("URL", max_length=500)
    urutan = models.PositiveIntegerField("Urutan Tampil", default=1)

    class Meta:
        ordering = ["urutan", "id"]
        verbose_name = "Tautan Terkait"
        verbose_name_plural = "Tautan Terkait"

    def __str__(self) -> str:
        return self.nama
