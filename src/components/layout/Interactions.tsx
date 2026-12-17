"use client";

// Comportamentos globais da página, num único componente de cliente:
// 1. Reveal ao rolar (DESIGN.md §7): elementos com data-reveal abaixo da dobra
//    sobem 16px e aparecem, uma única vez. data-reveal="2" = 2º item do grupo (60ms cada, máx. 4).
// 2. Rastreamento: cliques em links com data-track viram cta_whatsapp_click no dataLayer.
import { useEffect } from "react";
import { trackCta } from "@/lib/track";

export function Interactions() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest<HTMLElement>("[data-track]");
      if (link?.dataset.track) trackCta(link.dataset.track);
    };
    document.addEventListener("click", onClick);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let io: IntersectionObserver | undefined;
    if (!reduce && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("reveal-in");
              io?.unobserve(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px" },
      );
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
        const step = Math.min(Math.max(Number(el.dataset.reveal) || 0, 0), 4);
        el.style.setProperty("--reveal-delay", `${step * 60}ms`);
        el.classList.add("reveal");
        io?.observe(el);
      });
    }

    return () => {
      document.removeEventListener("click", onClick);
      io?.disconnect();
    };
  }, []);

  return null;
}
