// Botão-link (DESIGN.md §6). Componente de servidor: o rastreamento é feito pelo
// componente Interactions, que lê o atributo data-track dos links clicados.
type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  tone?: "dark" | "light";
  track?: string;
  arrow?: boolean;
  className?: string;
};

const styles = {
  "primary-dark": "bg-paper text-ink hover:bg-white",
  "primary-light": "bg-ink text-paper hover:bg-ink-raised",
  "secondary-dark": "border border-paper/30 text-paper hover:border-signal",
  "secondary-light": "border border-ink/30 text-ink hover:border-signal-ink",
} as const;

export function CtaLink({ href, children, variant = "primary", tone = "dark", track, arrow = true, className = "" }: Props) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      data-track={track}
      className={`group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg px-6 py-3.5 text-base font-semibold transition-[transform,background-color,border-color,color] duration-200 ease-out active:scale-[0.97] ${styles[`${variant}-${tone}`]} ${className}`}
    >
      {children}
      {arrow && <ArrowIcon />}
    </a>
  );
}

export function ArrowIcon() {
  return (
    <svg
      className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
