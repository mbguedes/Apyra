import { SectionHeading } from "@/components/ui/SectionHeading";
import { mediaChannels, mediaStages } from "@/data/site";

export function Media() {
  const last = mediaStages.length - 1;
  return (
    <section id="midia" aria-labelledby="midia-title">
      <div className="container-x section-y">
        <SectionHeading
          id="midia-title"
          label="Mídia & aquisição"
          title="Apareça para as pessoas certas. No momento certo."
          lead="Estratégia de canais e campanhas desenhada para acompanhar a jornada completa do consumidor."
        />
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="label-mono mb-4 text-fog-400">Cobertura de jornada</p>
            <ul>
              {mediaChannels.map((channel) => (
                <li key={channel} className="flex gap-4 border-b border-line-dark py-4 text-lg last:border-b-0">
                  <span aria-hidden="true" className="mt-[0.55em] block h-1.5 w-1.5 shrink-0 rotate-45 bg-fog-400" />
                  {channel}
                </li>
              ))}
            </ul>
          </div>
          <figure data-reveal="" className="rounded-xl border border-line-dark p-6 md:p-8">
            <div className="flex flex-col gap-7">
              {mediaStages.map((stage, i) => (
                <div key={stage.title}>
                  <div className="mb-2.5 flex items-baseline justify-between gap-4">
                    <span className="text-lg font-medium">{stage.title}</span>
                    <span className={`font-mono text-label ${i === last ? "text-signal" : "text-fog-400"}`}>{stage.text}</span>
                  </div>
                  <div className="h-2.5 rounded-sm bg-ink-raised">
                    <div
                      className={`h-full rounded-sm ${i === last ? "bg-signal" : i === 0 ? "bg-fog-500/60" : "bg-fog-400"}`}
                      style={{ width: stage.width }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <figcaption className="mt-8 border-t border-line-dark pt-5 text-[15px] leading-relaxed text-fog-300">
              A estratégia define o papel de cada canal e a métrica que realmente importa em cada etapa.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
