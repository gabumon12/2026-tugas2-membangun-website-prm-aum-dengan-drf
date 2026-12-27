"""Custom permission classes untuk REST API SMK Muhammadiyah 1 Surakarta."""
from rest_framework.permissions import SAFE_METHODS, BasePermission


class IsStaffUser(BasePermission):
    """Hanya mengizinkan pengguna terautentikasi dengan status is_staff=True."""

    def has_permission(self, request, view) -> bool:
        user = request.user
        return bool(user and user.is_authenticated and user.is_staff)


class IsStaffOrReadOnly(BasePermission):
    """Mengizinkan metode baca untuk publik, dan tulis hanya untuk staf."""

    def has_permission(self, request, view) -> bool:
        if request.method in SAFE_METHODS:
            return True
        user = request.user
        return bool(user and user.is_authenticated and user.is_staff)
