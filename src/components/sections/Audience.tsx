import { CtaLink } from "@/components/ui/CtaLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { audiences, contact } from "@/data/site";

export function Audience() {
  return (
    <section id="para-quem" aria-labelledby="para-quem-title" className="bg-paper text-ink">
      <div className="container-x section-y">
        <SectionHeading
          id="para-quem-title"
          tone="light"
          label="Para quem"
          title="O mesmo método, na escala do seu negócio."
          lead="Uma operação de grande conta para quem já investe pesado e para quem está começando a anunciar."
        />
        <div className="grid gap-px border-y border-line-light bg-line-light md:grid-cols-2">
          {audiences.map((group, i) => (
            <article key={group.label} data-reveal={i} className="bg-paper py-10 md:px-10 md:first:pl-0 md:last:pr-0">
              <p className="label-mono mb-5 text-signal-ink">{group.label}</p>
              <h3 className="mb-8 max-w-[440px] text-h3-sm font-medium md:min-h-[3.75em] md:text-h3">{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item} className="flex gap-4 border-t border-line-light py-3.5 text-base text-muted">
                    <span aria-hidden="true" className="mt-[0.6em] block h-1.5 w-1.5 shrink-0 rotate-45 bg-signal-mark" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
          <CtaLink href={contact.whatsappUrl} tone="light" track="para-quem">
            Conversar sobre o meu cenário
          </CtaLink>
          <p className="text-sm text-muted">A recomendação é proporcional ao momento do negócio.</p>
        </div>
      </div>
    </section>
  );
}
