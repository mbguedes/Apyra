// Camada de medição pronta para GTM/GA4 (DESIGN.md §9). Sem IDs ainda:
// os eventos vão para window.dataLayer e ficam disponíveis quando o GTM for instalado.
type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

export function pushDataLayer(payload: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push(payload);
}

export function trackCta(source: string) {
  pushDataLayer({ event: "cta_whatsapp_click", cta_source: source });
}
