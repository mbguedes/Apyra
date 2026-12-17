"use client";

import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { CtaLink } from "@/components/ui/CtaLink";
import { contact, nav } from "@/data/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line-dark bg-ink">
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <a href="#topo" aria-label="Octant Digital, voltar ao início" className="rounded-sm" onClick={close}>
          <BrandLogo size={21} tag />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex gap-8 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-fog-300 transition-colors duration-200 ease-out hover:text-paper">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-track="header"
            className="hidden min-h-11 items-center rounded-lg border border-paper/30 px-4 text-sm font-medium transition-colors duration-200 ease-out hover:border-signal sm:inline-flex"
          >
            Falar no WhatsApp
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-paper/20 lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>

      <nav
        id="menu-mobile"
        aria-label="Menu"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line-dark bg-ink lg:hidden"
      >
        <ul className="container-x flex flex-col py-4">
          {nav.map((item) => (
            <li key={item.href} className="border-b border-line-dark last:border-b-0">
              <a href={item.href} className="flex min-h-[52px] items-center text-lg" onClick={close}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="container-x pb-6">
          <CtaLink href={contact.whatsappUrl} track="menu-mobile" className="w-full">
            Agendar diagnóstico
          </CtaLink>
        </div>
      </nav>
    </header>
  );
}
