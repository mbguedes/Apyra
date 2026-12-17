// Wordmark Octant (DESIGN.md §4): losango a 45° + "octant" em minúsculas, Geist 600.
type Props = {
  tone?: "dark" | "light";
  size?: number;
  tag?: boolean;
};

export function BrandLogo({ tone = "dark", size = 21, tag = false }: Props) {
  const dark = tone === "dark";
  return (
    <span
      className={`inline-flex items-center leading-none ${dark ? "text-paper" : "text-ink"}`}
      style={{ fontSize: size, gap: "0.42em" }}
    >
      <span
        aria-hidden="true"
        className="block shrink-0 rotate-45"
        style={{ width: "0.4em", height: "0.4em", background: dark ? "#FF7A45" : "#D9541E" }}
      />
      <span className="font-semibold tracking-[-0.035em]">octant</span>
      {tag && (
        <span
          className={`rounded border px-1.5 py-[3px] font-mono text-[11px] font-normal tracking-normal ${
            dark ? "border-paper/15 text-fog-400" : "border-ink/15 text-muted"
          }`}
        >
          digital
        </span>
      )}
    </span>
  );
}
