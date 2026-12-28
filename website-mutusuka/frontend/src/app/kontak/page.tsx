
import ContactForm from "./ContactForm";

export const metadata = {
  title: "Hubungi Kami | SMK Mutusuka",
};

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
                  Jl. Kahayan 1 No.1, Joyotakan, Kec. Serengan, Kota Surakarta, Jawa Tengah 57157
                </p>
              </div>

              <div>
                <p className="font-semibold">Telepon / WhatsApp</p>
                <div className="mt-1 flex flex-wrap gap-x-4">
                  <a className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-emerald-800" href="tel:+6285113634442">
                    0851-1363-4442
                  </a>
                  <a className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-emerald-800" href="tel:+62271646940">
                    (0271) 646 940
                  </a>
                </div>
              </div>

              <div>
                <p className="font-semibold">Email Resmi</p>
                <p className="mt-1">
                  <a className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-emerald-800" href="mailto:smk_muh1ska@yahoo.com">
                    smk_muh1ska@yahoo.com
                  </a>
                </p>
              </div>

              <div>
                <p className="font-semibold">Media Sosial Resmi</p>
                <ul className="mt-1">
                  <li>
                    <a className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-emerald-800" href="https://www.instagram.com/smk_mutusuka" target="_blank" rel="noopener noreferrer">
                      Instagram · @smk_mutusuka
                    </a>
                  </li>
                  <li>
                    <a className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-emerald-800" href="https://www.tiktok.com/@smk_mutusuka" target="_blank" rel="noopener noreferrer">
                      TikTok · @smk_mutusuka
                    </a>
                  </li>
                  <li>
                    <a className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-emerald-800" href="https://www.facebook.com/share/1AEmSqscSG/" target="_blank" rel="noopener noreferrer">
                      Facebook · Smk Mutusuka
                    </a>
                  </li>
                  <li>
                    <a className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-emerald-800" href="https://www.threads.com/@smk_mutusuka" target="_blank" rel="noopener noreferrer">
                      Threads · @smk_mutusuka
                    </a>
                  </li>
                  <li>
                    <a className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-emerald-800" href="https://x.com/SMKMUTUSUKa" target="_blank" rel="noopener noreferrer">
                      X · @SMKMUTUSUKa
                    </a>
                  </li>
                </ul>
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
