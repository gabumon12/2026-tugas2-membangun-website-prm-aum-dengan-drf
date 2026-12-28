
"use client";

import { useState, type FormEvent } from "react";
import { ApiError, apiFetch } from "../../lib/api";

type FormData = {
  nama: string;
  email: string;
  subjek: string;
  pesan: string;
};

type FieldErrors = Partial<Record<keyof FormData, string>>;

const initialForm: FormData = {
  nama: "",
  email: "",
  subjek: "",
  pesan: "",
};

function extractErrors(data: unknown): FieldErrors {
  if (!data || typeof data !== "object") return {};

  const result: FieldErrors = {};
  const fields: (keyof FormData)[] = [
    "nama",
    "email",
    "subjek",
    "pesan",
  ];

  for (const field of fields) {
    const value = (data as Record<string, unknown>)[field];

    if (Array.isArray(value) && value.length > 0) {
      result[field] = String(value[0]);
    } else if (typeof value === "string") {
      result[field] = value;
    }
  }

  return result;
}

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [success, setSuccess] = useState("");
  const [generalError, setGeneralError] = useState("");
  const [loading, setLoading] = useState(false);

  function updateField(field: keyof FormData, value: string) {
    setForm((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
    setSuccess("");
    setGeneralError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setErrors({});
    setSuccess("");
    setGeneralError("");

    const localErrors: FieldErrors = {};

    if (form.nama.trim().length < 2) {
      localErrors.nama = "Nama minimal 2 karakter.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      localErrors.email = "Masukkan alamat email yang valid.";
    }

    if (form.subjek.trim().length < 4) {
      localErrors.subjek = "Subjek minimal 4 karakter.";
    }

    if (form.pesan.trim().length < 20) {
      localErrors.pesan = "Pesan minimal 20 karakter.";
    }

    if (Object.keys(localErrors).length > 0) {
      setErrors(localErrors);
      return;
    }

    setLoading(true);

    try {
      await apiFetch("/api/pesan/", {
        method: "POST",
        body: JSON.stringify({
          nama: form.nama.trim(),
          email: form.email.trim(),
          subjek: form.subjek.trim(),
          pesan: form.pesan.trim(),
        }),
      });

      setForm(initialForm);
      setErrors({});
      setSuccess("Pesan berhasil dikirim. Terima kasih telah menghubungi kami!");
    } catch (error) {
      if (error instanceof ApiError && error.status === 400) {
        const fieldErrors = extractErrors(error.data);
        setErrors(fieldErrors);

        if (Object.keys(fieldErrors).length === 0) {
          setGeneralError("Data belum dapat diproses. Periksa kembali formulir.");
        }
      } else if (error instanceof ApiError && error.status === 429) {
        setGeneralError("Batas pengiriman pesan tercapai. Silakan coba lagi nanti.");
      } else {
        setGeneralError("Pesan belum berhasil dikirim. Periksa koneksi dan coba lagi.");
      }
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-base outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100";

  function fieldError(field: keyof FormData) {
    return errors[field] ? (
      <p id={`${field}-error`} className="mt-2 text-sm text-red-600" role="alert">
        {errors[field]}
      </p>
    ) : null;
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div>
        <label htmlFor="nama" className="text-sm font-semibold">
          Nama lengkap
        </label>
        <input
          id="nama"
          name="nama"
          autoComplete="name"
          value={form.nama}
          onChange={(e) => updateField("nama", e.target.value)}
          className={inputClass}
          placeholder="Masukkan nama lengkap"
          aria-invalid={!!errors.nama}
          aria-describedby={errors.nama ? "nama-error" : undefined}
        />
        {fieldError("nama")}
      </div>

      <div>
        <label htmlFor="email" className="text-sm font-semibold">
          Alamat email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(e) => updateField("email", e.target.value)}
          className={inputClass}
          placeholder="nama@email.com"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {fieldError("email")}
      </div>

      <div>
        <label htmlFor="subjek" className="text-sm font-semibold">
          Subjek
        </label>
        <input
          id="subjek"
          name="subjek"
          value={form.subjek}
          onChange={(e) => updateField("subjek", e.target.value)}
          className={inputClass}
          placeholder="Perihal pesan"
          aria-invalid={!!errors.subjek}
          aria-describedby={errors.subjek ? "subjek-error" : undefined}
        />
        {fieldError("subjek")}
      </div>

      <div>
        <label htmlFor="pesan" className="text-sm font-semibold">
          Pesan
        </label>
        <textarea
          id="pesan"
          name="pesan"
          rows={5}
          value={form.pesan}
          onChange={(e) => updateField("pesan", e.target.value)}
          className={inputClass}
          placeholder="Tuliskan pesan minimal 20 karakter..."
          aria-invalid={!!errors.pesan}
          aria-describedby={errors.pesan ? "pesan-error" : undefined}
        />
        <div className="mt-1 flex justify-between text-xs text-gray-500">
          <span>Minimal 20 karakter</span>
          <span>{form.pesan.trim().length} karakter</span>
        </div>
        {fieldError("pesan")}
      </div>

      {generalError && (
        <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {generalError}
        </p>
      )}

      {success && (
        <p role="status" className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">
          {success}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-[#065F46] px-6 py-4 font-semibold text-white transition hover:bg-[#064E3B] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Mengirim pesan..." : "Kirim Pesan"}
      </button>
    </form>
  );
}
