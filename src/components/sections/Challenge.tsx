import { SectionHeading } from "@/components/ui/SectionHeading";
import { challenges } from "@/data/site";

export function Challenge() {
  return (
    <section id="desafio" aria-labelledby="desafio-title" className="bg-paper text-ink">
      <div className="container-x section-y">
        <SectionHeading
          id="desafio-title"
          tone="light"
          title="Crescer não é apenas gerar mais leads."
          lead="É fazer cada investimento trabalhar melhor, da primeira impressão ao fechamento."
        />
        <div className="grid border-t border-line-light md:grid-cols-3">
          {challenges.map((item, i) => (
            <article
              key={item.title}
              data-reveal={i}
              className="border-b border-line-light py-8 md:border-b-0 md:px-8 md:first:pl-0 md:last:pr-0 md:not-last:border-r"
            >
              <p className="label-mono mb-5 text-signal-ink">{item.label}</p>
              <h3 className="mb-3 text-h3-sm font-medium md:text-h3">{item.title}</h3>
              <p className="text-base leading-relaxed text-muted">{item.text}</p>
            </article>
          ))}
        </div>
        <p data-reveal="" className="mt-12 max-w-[760px] text-h3-sm font-medium md:mt-16 md:text-h3">
          A Octant conecta aquisição, dados e operação comercial em um ecossistema contínuo.
        </p>
      </div>
    </section>
  );
}
