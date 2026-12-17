import { BrandLogo } from "@/components/brand/BrandLogo";
import { contact, nav } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-line-dark bg-ink-deep">
      <div className="container-x flex flex-wrap items-start justify-between gap-x-12 gap-y-8 py-12">
        <div>
          <BrandLogo size={24} />
          <p className="mt-3 font-mono text-xs text-fog-400">Engenharia da performance</p>
        </div>
        <nav aria-label="Rodapé">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-fog-300">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="hover:text-paper">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-sm text-fog-300">
          <p>
            <a href={`mailto:${contact.email}`} className="hover:text-paper">
              {contact.email}
            </a>
          </p>
          <p className="mt-1">{contact.domain}</p>
        </div>
      </div>
      <div className="container-x border-t border-line-dark py-6">
        <p className="text-xs text-fog-500">© {new Date().getFullYear()} Octant Digital. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
