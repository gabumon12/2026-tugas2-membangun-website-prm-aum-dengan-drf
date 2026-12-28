"use client";

import { Suspense, useRef, useState } from "react";
import TopBar from "./TopBar";
import LeftOverlayDrawer from "./LeftOverlayDrawer";
import Footer from "./Footer";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <a className="skip-link" href="#konten">Lewati navigasi</a>
      <Suspense fallback={<div style={{ minHeight: 72 }} />}>
        <TopBar trigger={button} open={open} show={() => setOpen(true)} />
        {open && <LeftOverlayDrawer close={() => {
          setOpen(false);
          button.current?.focus();
        }} />}
      </Suspense>
      <div id="konten" tabIndex={-1}>{children}</div>
      <Footer />
    </>
  );
}
