import "./globals.css";
import "../components/shell.css";
import AppShell from "../components/AppShell";

export const metadata = {
  title: "SMK Mutusuka | SMK Muhammadiyah 1 Surakarta",
  description: "Profil, program keahlian, berita, dan agenda SMK Muhammadiyah 1 Surakarta.",
  icons: {
    icon: "/images/logo-smk-mutusuka.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="id"><body><AppShell>{children}</AppShell></body></html>;
}
