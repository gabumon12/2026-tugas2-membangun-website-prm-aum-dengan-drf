"""Django settings for SMK Muhammadiyah 1 Surakarta (SMK Mutusuka) backend."""
import os
import sys
from datetime import timedelta
from pathlib import Path

import dj_database_url
from django.core.management.utils import get_random_secret_key
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent

load_dotenv(BASE_DIR / ".env")


def _env_bool(name: str, default: bool = False) -> bool:
    raw = os.environ.get(name)
    if raw is None:
        return default
    return raw.strip().lower() in {"1", "true", "yes", "on"}


def _env_list(name: str, default: str = "") -> list[str]:
    raw = os.environ.get(name, default)
    return [item.strip() for item in raw.split(",") if item.strip()]


DEBUG = _env_bool("DEBUG", default=False)

SECRET_KEY = os.environ.get("SECRET_KEY", "").strip()
_DEV_SAFE_COMMANDS = {"check", "test", "collectstatic", "makemigrations", "migrate"}
if not SECRET_KEY and (DEBUG or any(cmd in sys.argv for cmd in _DEV_SAFE_COMMANDS)):
    SECRET_KEY = get_random_secret_key()

ALLOWED_HOSTS = _env_list("ALLOWED_HOSTS", "localhost,127.0.0.1")
CSRF_TRUSTED_ORIGINS = _env_list(
    "CSRF_TRUSTED_ORIGINS", "http://localhost:8000,http://127.0.0.1:8000"
)
CORS_ALLOWED_ORIGINS = _env_list(
    "CORS_ALLOWED_ORIGINS", "http://localhost:3000,http://127.0.0.1:3000"
)
CORS_ALLOW_ALL_ORIGINS = False

PUBLIC_API_BASE_URL = os.environ.get("PUBLIC_API_BASE_URL", "").strip().rstrip("/")
NUM_PROXIES = max(0, int((os.environ.get("NUM_PROXIES") or "0").strip()))

INSTALLED_APPS = [
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    "corsheaders",
    "rest_framework",
    "drf_spectacular",
    "core",
]

MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "whitenoise.middleware.WhiteNoiseMiddleware",
    "corsheaders.middleware.CorsMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

ROOT_URLCONF = "config.urls"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

WSGI_APPLICATION = "config.wsgi.application"
ASGI_APPLICATION = "config.asgi.application"

DATABASE_URL = os.environ.get("DATABASE_URL", "").strip()
if DATABASE_URL:
    DATABASES = {
        "default": dj_database_url.parse(
            DATABASE_URL,
            conn_max_age=600,
            ssl_require=_env_bool("DB_SSL_REQUIRE", default=False),
        )
    }
else:
    DATABASES = {
        "default": {
            "ENGINE": "django.db.backends.sqlite3",
            "NAME": BASE_DIR / "db.sqlite3",
        }
    }

AUTH_PASSWORD_VALIDATORS = [
    {
        "NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator",
    },
    {
        "NAME": "django.contrib.auth.password_validation.MinimumLengthValidator",
    },
    {
        "NAME": "django.contrib.auth.password_validation.CommonPasswordValidator",
    },
    {
        "NAME": "django.contrib.auth.password_validation.NumericPasswordValidator",
    },
]

LANGUAGE_CODE = "id"
TIME_ZONE = "Asia/Jakarta"
USE_I18N = True
USE_TZ = True

STATIC_URL = "/static/"
STATIC_ROOT = BASE_DIR / "staticfiles"

MEDIA_URL = "/media/"
MEDIA_ROOT = BASE_DIR / "media"
SERVE_MEDIA = _env_bool("SERVE_MEDIA", default=DEBUG)

def build_default_storage_config(env: dict[str, str] | None = None) -> dict:
    """Bangun konfigurasi storage default: lokal jika bucket kosong, S3 jika diatur."""
    source = os.environ if env is None else env
    bucket_name = (source.get("STORAGE_BUCKET_NAME") or "").strip()
    if not bucket_name:
        return {
            "BACKEND": "django.core.files.storage.FileSystemStorage",
        }

    querystring_raw = (source.get("STORAGE_QUERYSTRING_AUTH") or "false").strip().lower()
    options: dict = {
        "bucket_name": bucket_name,
        "access_key": (source.get("STORAGE_ACCESS_KEY_ID") or "").strip(),
        "secret_key": (source.get("STORAGE_SECRET_ACCESS_KEY") or "").strip(),
        "region_name": (source.get("STORAGE_REGION_NAME") or "ap-southeast-1").strip()
        or "ap-southeast-1",
        "signature_version": "s3v4",
        "addressing_style": (source.get("STORAGE_ADDRESSING_STYLE") or "path").strip()
        or "path",
        "querystring_auth": querystring_raw in {"1", "true", "yes", "on"},
        "file_overwrite": False,
        "default_acl": None,
        "url_protocol": "https:",
    }

    endpoint_url = (source.get("STORAGE_ENDPOINT_URL") or "").strip()
    if endpoint_url:
        options["endpoint_url"] = endpoint_url

    custom_domain = (source.get("STORAGE_CUSTOM_DOMAIN") or "").strip()
    if custom_domain:
        options["custom_domain"] = custom_domain

    location = (source.get("STORAGE_LOCATION") or "").strip()
    if location:
        options["location"] = location

    return {
        "BACKEND": "storages.backends.s3.S3Storage",
        "OPTIONS": options,
    }


STORAGES = {
    "default": build_default_storage_config(),
    "staticfiles": {
        "BACKEND": "whitenoise.storage.CompressedStaticFilesStorage",
    },
}

DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"

SECURE_SSL_REDIRECT = _env_bool("SECURE_SSL_REDIRECT", default=False)
SESSION_COOKIE_SECURE = _env_bool("SESSION_COOKIE_SECURE", default=False)
CSRF_COOKIE_SECURE = _env_bool("CSRF_COOKIE_SECURE", default=False)
if NUM_PROXIES > 0:
    SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
    USE_X_FORWARDED_HOST = _env_bool("USE_X_FORWARDED_HOST", default=True)

REST_FRAMEWORK = {
    "DEFAULT_AUTHENTICATION_CLASSES": (
        "rest_framework_simplejwt.authentication.JWTAuthentication",
    ),
    "DEFAULT_SCHEMA_CLASS": "drf_spectacular.openapi.AutoSchema",
    "DEFAULT_PAGINATION_CLASS": "rest_framework.pagination.PageNumberPagination",
    "PAGE_SIZE": 6,
    "DEFAULT_THROTTLE_RATES": {
        "pesan": "5/hour",
    },
    "NUM_PROXIES": NUM_PROXIES,
}

SIMPLE_JWT = {
    "ACCESS_TOKEN_LIFETIME": timedelta(minutes=30),
    "REFRESH_TOKEN_LIFETIME": timedelta(days=1),
    "AUTH_HEADER_TYPES": ("Bearer",),
}

SPECTACULAR_SETTINGS = {
    "TITLE": "API Website SMK Muhammadiyah 1 Surakarta",
    "DESCRIPTION": "Dokumentasi REST API website resmi SMK Muhammadiyah 1 Surakarta (SMK Mutusuka).",
    "VERSION": "1.0.0",
    "SERVE_INCLUDE_SCHEMA": False,
}
