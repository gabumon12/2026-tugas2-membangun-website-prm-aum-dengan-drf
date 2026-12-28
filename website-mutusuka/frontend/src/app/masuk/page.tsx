
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { login } from "../../lib/auth";
import { ApiError } from "../../lib/api";

export default function MasukPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!username.trim() || !password) {
      setError("Username dan password wajib diisi.");
      return;
    }

    setLoading(true);

    try {
      await login(username.trim(), password);

      router.replace("/kelola");
      router.refresh();
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setError("Username atau password tidak sesuai.");
      } else {
        setError("Login gagal. Periksa koneksi dan coba lagi.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F7F5] px-5 py-12">
      <section className="w-full max-w-md rounded-3xl bg-white p-8 shadow-lg">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center text-sm font-medium text-emerald-800 hover:underline"
        >
          ← Kembali ke Beranda
        </Link>

        <div className="mb-8 mt-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700">
            SMK Mutusuka
          </p>

          <h1 className="mt-3 text-3xl font-bold text-gray-900">
            Login Staf
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#4B5563]">
            Silakan masuk menggunakan akun staf untuk mengakses
            halaman pengelolaan website.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <label htmlFor="username" className="text-sm font-semibold text-gray-800">
              Username
            </label>
            <input
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
              aria-invalid={Boolean(error)}
              className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 text-base outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
              placeholder="Masukkan username"
            />
          </div>

          <div>
            <label htmlFor="password" className="text-sm font-semibold text-gray-800">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
              aria-invalid={Boolean(error)}
              className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 text-base outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
              placeholder="Masukkan password"
            />
          </div>

          {error && (
            <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="min-h-[44px] w-full rounded-xl bg-[#065F46] px-5 py-3.5 font-semibold text-white transition hover:bg-[#064E3B] disabled:opacity-60"
          >
            {loading ? "Memproses..." : "Masuk"}
          </button>
        </form>

        <p className="mt-7 text-center text-xs text-[#4B5563]">
          Halaman khusus pengelola website SMK Mutusuka.
        </p>
      </section>
    </main>
  );
}
