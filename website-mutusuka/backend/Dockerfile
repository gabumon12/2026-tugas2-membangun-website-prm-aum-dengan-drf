FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    UV_LINK_MODE=copy \
    UV_COMPILE_BYTECODE=1 \
    UV_CACHE_DIR=/tmp/uv-cache \
    PORT=8000

COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/

WORKDIR /app

# Install locked dependencies first to leverage Docker layer cache
COPY pyproject.toml uv.lock .python-version ./
RUN uv sync --frozen --no-dev \
    && rm -rf /tmp/uv-cache

# Keep runtime `uv run` offline using the preinstalled virtual environment
ENV PATH="/app/.venv/bin:$PATH" \
    UV_NO_SYNC=1

COPY . .

# Defense-in-depth for Windows clones: normalize line endings and set executable bit
RUN sed -i 's/\r$//' /app/entrypoint.sh && chmod +x /app/entrypoint.sh

# Collect Django & DRF static files at build time for WhiteNoise (DEBUG=False)
RUN python manage.py collectstatic --noinput

# Create dedicated non-root user and grant ownership for media/static/app/cache
RUN groupadd --system --gid 10001 appuser \
    && useradd --system --uid 10001 --gid appuser --home-dir /app appuser \
    && mkdir -p /app/media /app/staticfiles /tmp/uv-cache \
    && chown -R appuser:appuser /app /tmp/uv-cache

USER appuser

EXPOSE 8000

ENTRYPOINT ["/app/entrypoint.sh"]
