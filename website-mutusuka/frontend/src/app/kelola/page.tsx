
"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ApiError } from "../../lib/api";
import { authFetch, logout } from "../../lib/auth";

type Berita = {
  id: number;
  judul: string;
  ringkasan: string;
  isi: string;
  tanggal_terbit: string;
  status_terbit: string;
  gambar_sampul?: string | null;
};

type Pesan = {
  id: number;
  nama: string;
  email: string;
  subjek: string;
  pesan: string;
  waktu_kirim: string;
  sudah_dibaca: boolean;
};

type FormBerita = {
  judul: string;
  ringkasan: string;
  isi: string;
  tanggal_terbit: string;
  status_terbit: string;
};

const initialForm: FormBerita = {
  judul: "",
  ringkasan: "",
  isi: "",
  tanggal_terbit: "",
  status_terbit: "draf",
};

function getResults<T>(data: unknown): T[] {
  if (Array.isArray(data)) return data as T[];

  if (
    data &&
    typeof data === "object" &&
    "results" in data &&
    Array.isArray(data.results)
  ) {
    return data.results as T[];
  }

  return [];
}

export default function KelolaPage() {
  const router = useRouter();

  const [berita, setBerita] = useState<Berita[]>([]);
  const [pesan, setPesan] = useState<Pesan[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<FormBerita>(initialForm);
  const [image, setImage] = useState<File | null>(null);

  const [activeTab, setActiveTab] = useState<"berita" | "pesan">("berita");
  const [authChecked, setAuthChecked] = useState(false);

  const handleAuthError = useCallback((err: unknown) => {
    if (err instanceof ApiError && err.status === 401) {
      logout();
      router.replace("/masuk");
      return true;
    }

    if (err instanceof ApiError && err.status === 403) {
      setError("Akun ini tidak memiliki izin sebagai staf.");
      return true;
    }

    return false;
  }, [router]);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [beritaData, pesanData] = await Promise.all([
        authFetch<unknown>("/api/kelola/berita/"),
        authFetch<unknown>("/api/kelola/pesan/"),
      ]);

      setBerita(getResults<Berita>(beritaData));
      setPesan(getResults<Pesan>(pesanData));
    } catch (err) {
      if (!handleAuthError(err)) {
        setError("Data dashboard gagal dimuat. Silakan coba lagi.");
      }
    } finally {
      setLoading(false);
    }
  }, [handleAuthError]);

  useEffect(() => {
    let hasToken = false;
    try {
      const parsed = JSON.parse(sessionStorage.getItem("mutusuka.tokens") || "null");
      hasToken = Boolean(parsed?.access);
    } catch {
      hasToken = false;
    }

    if (!hasToken) {
      router.replace("/masuk");
      return;
    }

    const timer = setTimeout(() => {
      setAuthChecked(true);
      void loadData();
    }, 0);

    return () => clearTimeout(timer);
  }, [loadData, router]);

  useEffect(() => {
    if (!modalOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setModalOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);
  function openCreate() {
    setEditingId(null);
    setForm(initialForm);
    setImage(null);
    setError("");
    setModalOpen(true);
  }

  function openEdit(item: Berita) {
    setEditingId(item.id);

    setForm({
      judul: item.judul,
      ringkasan: item.ringkasan,
      isi: item.isi,
      tanggal_terbit: item.tanggal_terbit
        ? new Date(item.tanggal_terbit).toISOString().slice(0, 16)
        : "",
      status_terbit: item.status_terbit,
    });

    setImage(null);
    setError("");
    setModalOpen(true);
  }

  async function saveBerita(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (image && image.size > 4 * 1024 * 1024) {
      setError("Ukuran gambar maksimal 4 MB.");
      return;
    }

    if (!form.tanggal_terbit) {
      setError("Tanggal terbit wajib diisi.");
      return;
    }

    setSaving(true);

    try {
      const body = new FormData();

      body.append("judul", form.judul.trim());
      body.append("ringkasan", form.ringkasan.trim());
      body.append("isi", form.isi.trim());
      body.append(
        "tanggal_terbit",
        new Date(form.tanggal_terbit).toISOString()
      );
      body.append("status_terbit", form.status_terbit);

      if (image) {
        body.append("gambar_sampul", image);
      }

      const endpoint = editingId
        ? `/api/kelola/berita/${editingId}/`
        : "/api/kelola/berita/";

      await authFetch(endpoint, {
        method: editingId ? "PATCH" : "POST",
        body,
      });

      setModalOpen(false);
      setSuccess(editingId ? "Berita berhasil diperbarui." : "Berita berhasil ditambahkan.");
      await loadData();
    } catch (err) {
      if (!handleAuthError(err)) {
        setError(
          err instanceof ApiError && err.status === 400
            ? "Data berita ditolak. Periksa kembali semua isian."
            : "Berita gagal disimpan."
        );
      }
    } finally {
      setSaving(false);
    }
  }

  async function deleteBerita(id: number) {
    if (!window.confirm("Yakin ingin menghapus berita ini?")) return;

    setError("");
    setSuccess("");

    try {
      await authFetch(`/api/kelola/berita/${id}/`, {
        method: "DELETE",
      });

      setSuccess("Berita berhasil dihapus.");
      await loadData();
    } catch (err) {
      if (!handleAuthError(err)) {
        setError("Berita gagal dihapus.");
      }
    }
  }

  async function markRead(id: number) {
    setError("");

    try {
      await authFetch(`/api/kelola/pesan/${id}/`, {
        method: "PATCH",
        body: JSON.stringify({ sudah_dibaca: true }),
      });

      setPesan((previous) =>
        previous.map((item) =>
          item.id === id ? { ...item, sudah_dibaca: true } : item
        )
      );
    } catch (err) {
      if (!handleAuthError(err)) {
        setError("Status pesan gagal diperbarui.");
      }
    }
  }

  function handleLogout() {
    logout();
    router.replace("/masuk");
    router.refresh();
  }

  const unreadCount = pesan.filter((item) => !item.sudah_dibaca).length;

  if (!authChecked) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-[#F5F7F5] px-5 py-16">
        <p role="status" className="text-sm text-[#4B5563]">
          Memeriksa sesi pengelola...
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F5F7F5] px-5 py-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-emerald-800">
              SMK Muhammadiyah 1 Surakarta
            </p>
            <h1 className="mt-2 text-3xl font-bold text-gray-900">
              Dashboard Kelola
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Kelola berita dan pesan masuk website sekolah.
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="min-h-[44px] rounded-xl border border-red-200 bg-white px-5 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-50"
          >
            Keluar
          </button>
        </header>

        <div className="mb-7 grid gap-5 sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">Total Berita</p>
            <p className="mt-2 text-3xl font-bold">{berita.length}</p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">Total Pesan</p>
            <p className="mt-2 text-3xl font-bold">{pesan.length}</p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">Pesan Belum Dibaca</p>
            <p className="mt-2 text-3xl font-bold text-emerald-800">
              {unreadCount}
            </p>
          </div>
        </div>

        {error && (
          <div role="alert" className="mb-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div role="status" className="mb-5 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">
            {success}
          </div>
        )}

        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("berita")}
              className={`min-h-[44px] rounded-xl px-5 py-2.5 text-sm font-semibold ${
                activeTab === "berita"
                  ? "bg-emerald-800 text-white"
                  : "bg-white text-gray-600"
              }`}
            >
              Berita
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("pesan")}
              className={`min-h-[44px] rounded-xl px-5 py-2.5 text-sm font-semibold ${
                activeTab === "pesan"
                  ? "bg-emerald-800 text-white"
                  : "bg-white text-gray-600"
              }`}
            >
              Pesan ({unreadCount} baru)
            </button>
          </div>

          <button
            type="button"
            onClick={() => void loadData()}
            className="min-h-[44px] rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold"
          >
            Muat Ulang
          </button>

          {activeTab === "berita" && (
            <button
              type="button"
              onClick={openCreate}
              className="min-h-[44px] rounded-xl bg-emerald-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-900"
            >
              + Tambah Berita
            </button>
          )}
        </div>

        <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
          {loading ? (
            <p className="p-10 text-center text-gray-500">
              Memuat data dashboard...
            </p>
          ) : activeTab === "berita" ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left text-sm">
                <thead className="bg-gray-50 text-gray-600">
                  <tr>
                    <th className="px-5 py-4">Judul Berita</th>
                    <th className="px-5 py-4">Tanggal Terbit</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {berita.map((item) => (
                    <tr key={item.id}>
                      <td className="px-5 py-4 font-semibold text-gray-800">
                        {item.judul}
                      </td>
                      <td className="px-5 py-4 text-gray-600">
                        {new Date(item.tanggal_terbit).toLocaleDateString("id-ID")}
                      </td>
                      <td className="px-5 py-4">
                        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold">
                          {item.status_terbit}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => openEdit(item)}
                            className="inline-flex min-h-[44px] items-center px-2 font-semibold text-emerald-800 hover:underline"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => void deleteBerita(item.id)}
                            className="inline-flex min-h-[44px] items-center px-2 font-semibold text-red-600 hover:underline"
                          >
                            Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {berita.length === 0 && (
                    <tr>
                      <td colSpan={4} className="p-10 text-center text-gray-500">
                        Belum ada berita.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {pesan.map((item) => (
                <article key={item.id} className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-gray-900">
                          {item.nama}
                        </h3>
                        {!item.sudah_dibaca && (
                          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                            Baru
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm text-gray-500">{item.email}</p>
                      <p className="mt-3 font-semibold">{item.subjek}</p>
                      <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-gray-600">
                        {item.pesan}
                      </p>
                      <p className="mt-3 text-xs text-gray-600">
                        {new Date(item.waktu_kirim).toLocaleString("id-ID")}
                      </p>
                    </div>

                    {!item.sudah_dibaca && (
                      <button
                        type="button"
                        onClick={() => void markRead(item.id)}
                        className="min-h-[44px] rounded-lg border border-emerald-700 px-4 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-50"
                      >
                        Tandai Dibaca
                      </button>
                    )}
                  </div>
                </article>
              ))}

              {pesan.length === 0 && (
                <p className="p-10 text-center text-gray-500">
                  Belum ada pesan masuk.
                </p>
              )}
            </div>
          )}
        </section>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className="my-auto w-full max-w-2xl rounded-2xl bg-white p-7 shadow-xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 id="modal-title" className="text-xl font-bold">
                {editingId ? "Edit Berita" : "Tambah Berita"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Tutup"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-2xl text-gray-600 hover:bg-gray-100"
              >
                ×
              </button>
            </div>

            <form onSubmit={saveBerita} className="space-y-4">
              <div>
                <label htmlFor="berita-judul" className="text-sm font-semibold">Judul</label>
                <input
                  id="berita-judul"
                  required
                  value={form.judul}
                  onChange={(e) => setForm({ ...form, judul: e.target.value })}
                  className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 text-base"
                />
              </div>

              <div>
                <label htmlFor="berita-ringkasan" className="text-sm font-semibold">Ringkasan</label>
                <textarea
                  id="berita-ringkasan"
                  required
                  rows={2}
                  value={form.ringkasan}
                  onChange={(e) => setForm({ ...form, ringkasan: e.target.value })}
                  className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 text-base"
                />
              </div>

              <div>
                <label htmlFor="berita-isi" className="text-sm font-semibold">Isi Berita</label>
                <textarea
                  id="berita-isi"
                  required
                  rows={6}
                  value={form.isi}
                  onChange={(e) => setForm({ ...form, isi: e.target.value })}
                  className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 text-base"
                />
              </div>

              <div>
                <label htmlFor="berita-tanggal" className="text-sm font-semibold">Tanggal Terbit</label>
                <input
                  id="berita-tanggal"
                  required
                  type="datetime-local"
                  value={form.tanggal_terbit}
                  onChange={(e) => setForm({ ...form, tanggal_terbit: e.target.value })}
                  className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 text-base"
                />
              </div>

              <div>
                <label htmlFor="berita-status" className="text-sm font-semibold">Status</label>
                <select
                  id="berita-status"
                  value={form.status_terbit}
                  onChange={(e) => setForm({ ...form, status_terbit: e.target.value })}
                  className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 text-base"
                >
                  <option value="draf">Draf</option>
                  <option value="terbit">Terbit</option>
                </select>
              </div>

              <div>
                <label htmlFor="berita-gambar" className="text-sm font-semibold">Gambar Sampul (maksimal 4 MB)</label>
                <input
                  id="berita-gambar"
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImage(e.target.files?.[0] ?? null)}
                  className="mt-2 block w-full text-sm"
                />
                {image && (
                  <p className="mt-2 text-xs text-gray-600">
                    {image.name} ({(image.size / 1024 / 1024).toFixed(2)} MB)
                  </p>
                )}
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="min-h-[44px] rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-semibold"
                >
                  Batal
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="min-h-[44px] rounded-xl bg-emerald-800 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
                >
                  {saving ? "Menyimpan..." : "Simpan Berita"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}
