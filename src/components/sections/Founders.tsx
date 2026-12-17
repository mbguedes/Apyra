import Image from "next/image";
import foundersPhoto from "../../../public/founders.jpg";
import { founderBrands, founderBrandsDisclaimer } from "@/data/site";

export function Founders() {
  return (
    <section id="fundadores" aria-labelledby="fundadores-title">
      <div className="container-x section-y">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-20">
          <figure data-reveal="" className="overflow-hidden rounded-xl border border-line-dark">
            <Image
              src={foundersPhoto}
              alt="Stefan Fagury e Márcio B. Guedes, fundadores da Octant"
              placeholder="blur"
              sizes="(min-width: 1024px) 420px, (min-width: 640px) 560px, 100vw"
              className="h-auto w-full"
            />
            <figcaption className="flex justify-between gap-4 border-t border-line-dark bg-ink-deep px-5 py-4 text-sm">
              <span>Stefan Fagury</span>
              <span>Márcio B. Guedes</span>
            </figcaption>
          </figure>

          <div>
            <p className="label-mono mb-4 text-signal">Quem conduz</p>
            <h2 id="fundadores-title" className="text-h2-sm font-medium md:text-h2">
              Rigor de operação em ambientes de alta exigência.
            </h2>
            <p className="mt-6 max-w-prose text-lead-sm text-fog-300">
              Fundada por Stefan Fagury e Márcio B. Guedes, a Octant combina experiência em gestão de contas globais com
              uma abordagem orientada a dados, eficiência operacional e resultado de negócio.
            </p>
            <p className="mt-4 max-w-prose text-lead-sm text-fog-300">
              No digital, somos o instrumento que posiciona sua marca e traça o caminho mais eficiente até seus
              resultados. Do latim <em className="not-italic text-paper">octans</em>: o instrumento de navegação que
              determinava a posição exata no oceano.
            </p>

            <div className="mt-10 rounded-xl border border-line-dark p-7">
              <p className="label-mono mb-6 text-fog-400">Repertório em contas globais</p>
              <ul className="grid grid-cols-2 gap-x-8 gap-y-5 text-h3 font-medium tracking-[-0.01em]">
                {founderBrands.map((brand) => (
                  <li key={brand}>{brand}</li>
                ))}
              </ul>
              <p className="mt-7 border-t border-line-dark pt-5 font-mono text-xs text-fog-500">{founderBrandsDisclaimer}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
