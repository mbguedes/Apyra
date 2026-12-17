import { SectionHeading } from "@/components/ui/SectionHeading";
import { startSteps } from "@/data/site";

export function Start() {
  return (
    <section id="como-comecamos" aria-labelledby="comecamos-title" className="border-t border-line-dark">
      <div className="container-x section-y">
        <SectionHeading
          id="comecamos-title"
          label="Como começamos"
          title="Primeiro, entendemos. Depois, priorizamos. Então, aceleramos."
          lead="Um processo consultivo para encontrar o ponto de maior impacto antes de ampliar o investimento."
        />
        <ol>
          {startSteps.map((step, i) => (
            <li
              key={step.title}
              data-reveal={i}
              className="grid gap-2 border-t border-line-dark py-6 md:grid-cols-[80px_280px_1fr] md:items-baseline md:gap-8"
            >
              <span className={`font-mono text-label ${i === 0 ? "text-signal" : "text-fog-400"}`}>0{i + 1}</span>
              <h3 className="text-h3-sm font-medium">{step.title}</h3>
              <p className="text-base leading-relaxed text-fog-300">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-2 border-t border-line-dark pt-6 text-[15px] text-fog-400">
          Cada projeto começa com contexto, objetivos claros e uma recomendação proporcional ao momento do negócio.
        </p>
      </div>
    </section>
  );
}
