"use client";

// Aviso de cookies com escolha real (LGPD): aceitar ou recusar a medição.
// A escolha vai para o dataLayer no formato do Consent Mode do Google, para o GTM
// só ativar ferramentas de medição quando houver consentimento.
import { useEffect, useState } from "react";
import { pushDataLayer } from "@/lib/track";

const KEY = "octant_consent_v1";
type Choice = "granted" | "denied";

function applyConsent(choice: Choice) {
  pushDataLayer({ event: "consent_update", analytics_storage: choice, ad_storage: choice });
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(KEY) as Choice | null;
    if (saved === "granted" || saved === "denied") applyConsent(saved);
    // Mostrar o aviso só depois da hidratação evita divergência entre servidor e cliente.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    else setVisible(true);
  }, []);

  const choose = (choice: Choice) => {
    localStorage.setItem(KEY, choice);
    applyConsent(choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Aviso de cookies"
      className="fixed inset-x-3 bottom-3 z-[55] mx-auto max-w-[720px] rounded-xl border border-paper/15 bg-ink-raised p-5 shadow-[0_12px_32px_rgb(0_0_0/0.35)] sm:inset-x-6 sm:bottom-6"
    >
      <p className="text-sm leading-relaxed text-fog-200">
        Usamos cookies essenciais para o site funcionar e, com a sua permissão, cookies de medição para entender como
        ele é usado. Você pode recusar sem perder nenhuma funcionalidade.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => choose("granted")}
          className="min-h-11 rounded-lg bg-paper px-5 text-sm font-semibold text-ink transition-[transform,background-color] duration-200 ease-out hover:bg-white active:scale-[0.97]"
        >
          Aceitar
        </button>
        <button
          type="button"
          onClick={() => choose("denied")}
          className="min-h-11 rounded-lg border border-paper/30 px-5 text-sm font-medium transition-[transform,border-color] duration-200 ease-out hover:border-signal active:scale-[0.97]"
        >
          Recusar
        </button>
      </div>
    </div>
  );
}
