import { HeroDial } from "@/components/brand/HeroDial";
import { CtaLink } from "@/components/ui/CtaLink";
import { contact } from "@/data/site";

export function Hero() {
  return (
    <section id="topo" aria-labelledby="hero-title">
      <div className="container-x flex flex-wrap items-center gap-x-12 gap-y-14 pt-14 pb-16 md:pt-24 md:pb-24">
        <div className="min-w-0 flex-[1_1_520px]">
          <p className="label-mono mb-6 text-fog-400 md:mb-7">23°33′S · 46°38′W — São Paulo</p>
          <h1 id="hero-title" className="text-display-sm font-medium md:text-display">
            Engenharia da performance.
          </h1>
          <p className="mt-6 max-w-[540px] text-lead-sm text-fog-300 md:mt-7 md:text-lead">
            Estratégia, mídia e tecnologia para transformar presença digital em crescimento mensurável. Para marcas
            em expansão e negócios locais que querem saber exatamente onde está o próximo resultado.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <CtaLink href={contact.whatsappUrl} track="hero">
              Agendar diagnóstico
            </CtaLink>
            <a
              href="#metodo"
              className="inline-flex min-h-11 items-center border-b border-paper/35 text-base transition-colors duration-200 ease-out hover:border-signal hover:text-signal"
            >
              Conhecer o método
            </a>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[300px] min-w-0 flex-[1_1_340px] sm:max-w-[440px]">
          <HeroDial />
        </div>
      </div>
    </section>
  );
}
