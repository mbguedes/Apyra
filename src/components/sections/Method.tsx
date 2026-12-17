import { SectionHeading } from "@/components/ui/SectionHeading";
import { methodSteps } from "@/data/site";

export function Method() {
  return (
    <section id="metodo" aria-labelledby="metodo-title">
      <div className="container-x section-y">
        <SectionHeading
          id="metodo-title"
          label="O que fazemos"
          title="Transformamos presença digital em performance real."
          lead="Planejamos, ativamos, mensuramos e aprimoramos a jornada para gerar crescimento sustentável."
        />
        <ol className="grid gap-px overflow-hidden rounded-xl border border-line-dark bg-line-dark sm:grid-cols-2 lg:grid-cols-5">
          {methodSteps.map((step, i) => (
            <li key={step.title} data-reveal={i} className="flex flex-col bg-ink p-6 lg:min-h-[248px]">
              <div className="mb-10 flex items-center justify-between font-mono text-label">
                <span className="text-fog-400">{step.n}</span>
                <span className={i === 1 ? "text-signal" : "text-fog-500"}>{step.angle}</span>
              </div>
              <h3 className="mb-2 text-h3-sm font-medium">{step.title}</h3>
              <p className="text-[15px] leading-relaxed text-fog-300">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="label-mono mt-6 text-fog-400">Uma operação integrada, não um conjunto de ações isoladas.</p>
      </div>
    </section>
  );
}
