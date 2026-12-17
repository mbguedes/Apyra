import { founderBrands, founderBrandsDisclaimer } from "@/data/site";

export function ProofStrip() {
  return (
    <section aria-label="Repertório dos fundadores" className="border-y border-line-dark">
      <div className="container-x flex flex-wrap items-baseline justify-between gap-x-10 gap-y-4 py-7">
        <p className="text-sm text-fog-400">Repertório dos fundadores em contas globais</p>
        <ul className="flex flex-wrap gap-x-10 gap-y-2 text-xl font-medium tracking-[-0.01em] text-fog-200">
          {founderBrands.map((brand) => (
            <li key={brand}>{brand}</li>
          ))}
        </ul>
        <p className="basis-full font-mono text-xs text-fog-500">{founderBrandsDisclaimer}</p>
      </div>
    </section>
  );
}
