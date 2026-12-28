export class ApiError extends Error {
  constructor(
    public status: number,
    public data: unknown,
  ) {
    super(`Permintaan API gagal (${status})`);
    this.name = "ApiError";
  }
}

export function getApiBaseUrl(): string {
  const baseUrl =
    typeof window === "undefined"
      ? process.env.API_INTERNAL_URL
      : process.env.NEXT_PUBLIC_API_URL;

  if (!baseUrl) {
    throw new Error("Alamat API belum dikonfigurasi.");
  }

  return baseUrl.replace(/\/+$/, "");
}

export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const baseUrl = getApiBaseUrl();
  const path = endpoint.replace(/^\/+/, "");
  const headers = new Headers(options.headers);

  if (!headers.has("Accept")) {
    headers.set("Accept", "application/json");
  }

  if (
    typeof options.body === "string" &&
    !headers.has("Content-Type")
  ) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${baseUrl}/${path}`, {
    cache: "no-store",
    ...options,
    headers,
  });

  if (response.status === 204) {
    return undefined as T;
  }

  const contentType = response.headers.get("content-type");
  const data = contentType?.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    throw new ApiError(response.status, data);
  }

  return data as T;
}