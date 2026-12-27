"""ViewSet dan APIView untuk endpoint publik dan kelola staf SMK Mutusuka."""
from django.utils import timezone
from drf_spectacular.utils import OpenApiParameter, extend_schema, extend_schema_view
from rest_framework import filters, generics, mixins, status, viewsets
from rest_framework.pagination import PageNumberPagination
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.throttling import SimpleRateThrottle
from rest_framework.views import APIView

from .models import (
    Agenda,
    Berita,
    Layanan,
    Pengurus,
    PesanMasuk,
    Profil,
    TautanTerkait,
)
from .permissions import IsStaffUser
from .serializers import (
    AgendaSerializer,
    BeritaKelolaSerializer,
    BeritaSerializer,
    LayananSerializer,
    PengurusSerializer,
    PesanMasukCreateSerializer,
    PesanMasukKelolaSerializer,
    ProfilSerializer,
    TautanTerkaitSerializer,
)


class BeritaPagination(PageNumberPagination):
    """Pagination 6 item per halaman untuk daftar berita publik."""

    page_size = 6


class PesanIPRateThrottle(SimpleRateThrottle):
    """Pembatas pengiriman pesan kontak publik (5/jam per IP)."""

    scope = "pesan"

    def get_cache_key(self, request, view):
        return self.cache_format % {
            "scope": self.scope,
            "ident": self.get_ident(request),
        }


class ProfilPublicView(APIView):
    """Mengembalikan profil organisasi sebagai satu objek JSON."""

    permission_classes = [AllowAny]

    @extend_schema(responses={200: ProfilSerializer})
    def get(self, request):
        profil = Profil.objects.first()
        if profil is None:
            return Response(
                {"detail": "Data profil belum tersedia."},
                status=status.HTTP_404_NOT_FOUND,
            )
        serializer = ProfilSerializer(profil, context={"request": request})
        return Response(serializer.data)


class PengurusViewSet(viewsets.ReadOnlyModelViewSet):
    """Daftar susunan pengurus publik terurut berdasarkan urutan tampil."""

    queryset = Pengurus.objects.all()
    serializer_class = PengurusSerializer
    permission_classes = [AllowAny]
    pagination_class = None


@extend_schema_view(
    list=extend_schema(
        parameters=[
            OpenApiParameter(
                name="kategori",
                type=str,
                location=OpenApiParameter.QUERY,
                required=False,
                enum=["jurusan", "ekstrakurikuler", "unit_produksi"],
                description="Filter kategori layanan/program.",
            )
        ]
    )
)
class LayananViewSet(viewsets.ReadOnlyModelViewSet):
    """Daftar dan detail layanan/program publik."""

    queryset = Layanan.objects.all()
    serializer_class = LayananSerializer
    permission_classes = [AllowAny]
    pagination_class = None
    lookup_field = "slug"

    def get_queryset(self):
        qs = super().get_queryset()
        kategori = self.request.query_params.get("kategori", "").strip()
        if kategori:
            qs = qs.filter(kategori=kategori)
        return qs


class BeritaPublicViewSet(viewsets.ReadOnlyModelViewSet):
    """Daftar dan detail berita terbit (6/halaman, pencarian judul/isi)."""

    queryset = Berita.objects.none()
    serializer_class = BeritaSerializer
    permission_classes = [AllowAny]
    pagination_class = BeritaPagination
    lookup_field = "slug"
    filter_backends = [filters.SearchFilter]
    search_fields = ["judul", "isi"]

    def get_queryset(self):
        return Berita.objects.terbit()


@extend_schema_view(
    list=extend_schema(
        parameters=[
            OpenApiParameter(
                name="waktu",
                type=str,
                location=OpenApiParameter.QUERY,
                required=False,
                enum=["akan-datang", "selesai"],
                description="Filter agenda mendatang atau yang sudah selesai.",
            )
        ]
    )
)
class AgendaViewSet(viewsets.ReadOnlyModelViewSet):
    """Daftar agenda kegiatan publik dengan filter waktu akan-datang/selesai."""

    queryset = Agenda.objects.all()
    serializer_class = AgendaSerializer
    permission_classes = [AllowAny]
    pagination_class = None

    def get_queryset(self):
        qs = super().get_queryset()
        waktu = self.request.query_params.get("waktu", "").strip()
        now = timezone.now()
        if waktu == "akan-datang":
            return qs.filter(waktu_mulai__gte=now).order_by("waktu_mulai", "id")
        if waktu == "selesai":
            return qs.filter(waktu_mulai__lt=now).order_by("-waktu_mulai", "-id")
        return qs


class TautanTerkaitViewSet(viewsets.ReadOnlyModelViewSet):
    """Daftar tautan terkait resmi organisasi."""

    queryset = TautanTerkait.objects.all()
    serializer_class = TautanTerkaitSerializer
    permission_classes = [AllowAny]
    pagination_class = None


class PesanCreateView(generics.CreateAPIView):
    """Endpoint publik pengiriman pesan kontak (throttled 5/jam per IP)."""

    queryset = PesanMasuk.objects.all()
    serializer_class = PesanMasukCreateSerializer
    permission_classes = [AllowAny]
    throttle_classes = [PesanIPRateThrottle]


class BeritaKelolaViewSet(viewsets.ModelViewSet):
    """CRUD lengkap berita khusus staf (termasuk draf dan tanggal masa depan)."""

    queryset = Berita.objects.all()
    serializer_class = BeritaKelolaSerializer
    permission_classes = [IsStaffUser]
    pagination_class = None
    parser_classes = [MultiPartParser, FormParser, JSONParser]


class PesanMasukKelolaViewSet(
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    mixins.UpdateModelMixin,
    viewsets.GenericViewSet,
):
    """Daftar pesan masuk dan tandai sudah dibaca khusus staf (tanpa POST/PUT/DELETE)."""

    http_method_names = ["get", "patch", "head", "options"]
    queryset = PesanMasuk.objects.all()
    serializer_class = PesanMasukKelolaSerializer
    permission_classes = [IsStaffUser]
    pagination_class = None
