import { SectionHeading } from "@/components/ui/SectionHeading";
import { differentials } from "@/data/site";

export function Differentials() {
  return (
    <section id="diferenciais" aria-labelledby="diferenciais-title" className="border-t border-line-light bg-paper text-ink">
      <div className="container-x section-y">
        <SectionHeading
          id="diferenciais-title"
          tone="light"
          label="Nossos diferenciais"
          title="Estratégia com profundidade técnica. Execução com transparência."
          lead="Não entregamos apenas tarefas: estruturamos uma operação que evolui junto com o negócio."
        />
        <ol className="grid gap-x-16 md:grid-cols-2">
          {differentials.map((item, i) => (
            <li key={item.title} data-reveal={i % 2} className="flex gap-6 border-t border-line-light py-7">
              <span className="w-8 shrink-0 pt-1 font-mono text-label text-signal-ink">0{i + 1}</span>
              <div>
                <h3 className="mb-2 text-h3-sm font-medium">{item.title}</h3>
                <p className="text-base leading-relaxed text-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p data-reveal="" className="mt-14 max-w-[820px] text-h2-sm font-medium md:mt-20 md:text-h2">
          Não é sobre fazer mais marketing. É sobre fazer o investimento gerar mais valor.
        </p>
      </div>
    </section>
  );
}
