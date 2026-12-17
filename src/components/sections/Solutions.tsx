import { SectionHeading } from "@/components/ui/SectionHeading";
import { solutions } from "@/data/site";

export function Solutions() {
  return (
    <section id="solucoes" aria-labelledby="solucoes-title" className="bg-paper text-ink">
      <div className="container-x section-y">
        <SectionHeading
          id="solucoes-title"
          tone="light"
          label="Nossas soluções"
          title="Especialidades que trabalham juntas."
          lead="Um portfólio completo para posicionar, escalar e consolidar marcas em diferentes estágios de maturidade digital."
        />
        <ul className="grid gap-px border border-line-light bg-line-light sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((item, i) => (
            <li key={item.title} data-reveal={i % 3} className="bg-paper p-6 md:p-8">
              <p className="label-mono mb-5 text-signal-ink">{item.n}</p>
              <h3 className="mb-3 text-h3-sm font-medium">{item.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
