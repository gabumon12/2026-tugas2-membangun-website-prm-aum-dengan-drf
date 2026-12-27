"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="school-width" style={{ paddingBlock: 70 }}>
      <p role="alert">Halaman belum dapat dimuat.</p>
      <button
        style={{ cursor: "pointer", textDecoration: "underline" }}
        onClick={reset}
      >
        Coba lagi
      </button>
    </main>
  );
}
