import Image from "next/image";

export default function Brand() {
  return (
    <Image
      unoptimized
      src="/images/logo-smk-mutusuka.png"
      alt="Logo SMK Muhammadiyah 1 Surakarta"
      width={40}
      height={40}
      className="brand-logo"
    />
  );
}
