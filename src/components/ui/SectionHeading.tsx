type Props = {
  title: string;
  lead?: string;
  label?: string;
  tone?: "dark" | "light";
  id?: string;
};

export function SectionHeading({ title, lead, label, tone = "dark", id }: Props) {
  const dark = tone === "dark";
  return (
    <div className="mb-12 flex flex-wrap items-end justify-between gap-x-12 gap-y-5 md:mb-14">
      <div className="max-w-[680px]">
        {label && <p className={`label-mono mb-4 ${dark ? "text-signal" : "text-signal-ink"}`}>{label}</p>}
        <h2 id={id} className="text-h2-sm font-medium md:text-h2">
          {title}
        </h2>
      </div>
      {lead && <p className={`max-w-[400px] text-lead-sm ${dark ? "text-fog-300" : "text-muted"}`}>{lead}</p>}
    </div>
  );
}
