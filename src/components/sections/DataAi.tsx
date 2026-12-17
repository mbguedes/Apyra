import { SectionHeading } from "@/components/ui/SectionHeading";
import { aiGuarantees, dataLayers } from "@/data/site";

export function DataAi() {
  return (
    <section id="dados" aria-labelledby="dados-title" className="border-t border-line-dark">
      <div className="container-x section-y">
        <SectionHeading
          id="dados-title"
          label="Dados, tecnologia & receita"
          title="Inteligência que não termina no clique."
          lead="Conectamos mensuração e operação comercial para fechar o ciclo entre marketing e vendas."
        />
        <div className="grid gap-px overflow-hidden rounded-xl border border-line-dark bg-line-dark md:grid-cols-3">
          {dataLayers.map((layer, i) => (
            <article key={layer.title} data-reveal={i} className="bg-ink p-7">
              <p className="label-mono mb-8 text-fog-400">{layer.label}</p>
              <h3 className="mb-3 text-h3-sm font-medium">{layer.title}</h3>
              <p className="text-[15px] leading-relaxed text-fog-300">{layer.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap gap-x-16 gap-y-8 border-t border-line-dark pt-10 md:mt-20">
          <div className="min-w-0 flex-[1_1_340px]">
            <h3 className="mb-4 text-h2-sm font-medium">IA na operação. Pessoas nas decisões.</h3>
            <p className="max-w-prose text-lead-sm text-fog-300">
              Usamos IA para monitorar contas e preparar campanhas, o que libera o time para estratégia. Nada vai ao ar
              sem revisão humana.
            </p>
          </div>
          <ol className="min-w-0 flex-[1_1_420px]">
            {aiGuarantees.map((item, i) => (
              <li key={item} data-reveal={i} className="flex gap-5 border-b border-line-dark py-4 text-lg last:border-b-0">
                <span className="w-7 shrink-0 pt-1 font-mono text-label text-signal">0{i + 1}</span>
                {item}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
