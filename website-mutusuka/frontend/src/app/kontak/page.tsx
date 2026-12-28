
import ContactForm from "./ContactForm";

export default function KontakPage() {
  return (
    <main className="min-h-screen bg-[#FAF9F6] px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="font-semibold text-emerald-800">
            SMK Muhammadiyah 1 Surakarta
          </p>

          <h1 className="mt-3 text-4xl font-bold text-gray-900">
            Hubungi Kami
          </h1>

          <p className="mt-4 max-w-2xl leading-7 text-gray-600">
            Silakan sampaikan pertanyaan, saran, atau informasi
            yang ingin Anda ketahui kepada kami.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <section className="rounded-2xl bg-white p-8 shadow-sm">
            <h2 className="mb-6 text-xl font-bold">
              Informasi Kontak
            </h2>

            <div className="space-y-5 text-sm text-gray-700">
              <div>
                <p className="font-semibold">Alamat</p>
                <p className="mt-2 leading-7">
                  Jl. Kahayan 1 No.1, Joyotakan,
                  Serengan, Surakarta, Jawa Tengah 57157.
                </p>
              </div>

              <div>
                <p className="font-semibold">Telepon / WhatsApp</p>
                <p className="mt-2">0851-1363-4442</p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl bg-white p-8 shadow-sm">
            <h2 className="mb-6 text-xl font-bold">
              Kirim Pesan
            </h2>

            <ContactForm />
          </section>
        </div>
      </div>
    </main>
  );
}
