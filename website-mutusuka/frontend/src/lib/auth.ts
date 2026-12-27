"use client";

import { ApiError, apiFetch } from "./api";

type Tokens = {
  access: string;
  refresh: string;
};

const key = "mutusuka.tokens";
let pending: Promise<string> | null = null;
let version = 0;

function readTokens(): Tokens {
  const raw = sessionStorage.getItem(key);

  if (!raw) {
    throw new ApiError(401, "Silakan masuk dulu.");
  }

  return JSON.parse(raw);
}

export function logout() {
  version++;
  pending = null;
  sessionStorage.removeItem(key);
}

export async function login(
  username: string,
  password: string
) {
  logout();

  const current = version;

  const tokens = await apiFetch<Tokens>(
    "/api/auth/token/",
    {
      method: "POST",
      body: JSON.stringify({ username, password }),
    }
  );

  if (current !== version) {
    throw new Error("Sesi berubah.");
  }

  if (!tokens.access || !tokens.refresh) {
    throw new Error("Token tidak lengkap.");
  }

  sessionStorage.setItem(key, JSON.stringify(tokens));
}

async function refreshAccess(
  refresh: string,
  current: number
) {
  try {
    const result = await apiFetch<{
      access: string;
      refresh?: string;
    }>("/api/auth/token/refresh/", {
      method: "POST",
      body: JSON.stringify({ refresh }),
    });

    if (current !== version) {
      throw new Error("Sesi berubah.");
    }

    if (!result.access) {
      throw new Error("Token baru tidak tersedia.");
    }

    sessionStorage.setItem(
      key,
      JSON.stringify({
        access: result.access,
        refresh: result.refresh ?? refresh,
      })
    );

    return result.access;
  } catch (error) {
    if (
      current === version &&
      error instanceof ApiError &&
      error.status === 401
    ) {
      logout();
    }

    throw error;
  } finally {
    if (current === version) {
      pending = null;
    }
  }
}

export async function authFetch<T>(
  endpoint: string,
  options: RequestInit = {}
) {
  const current = version;
  const tokens = readTokens();

  function send(access: string) {
    if (current !== version) {
      throw new Error("Sesi berubah.");
    }

    const headers = new Headers(options.headers);

    headers.set("Authorization", "Bearer " + access);

    return apiFetch<T>(endpoint, {
      ...options,
      headers,
    });
  }

  try {
    return await send(tokens.access);
  } catch (error) {
    if (
      !(error instanceof ApiError) ||
      error.status !== 401 ||
      current !== version
    ) {
      throw error;
    }

    const latest = readTokens();

    if (latest.access !== tokens.access) {
      return send(latest.access);
    }

    pending ??= refreshAccess(latest.refresh, current);

    return send(await pending);
  }
}