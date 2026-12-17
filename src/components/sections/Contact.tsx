import { CtaLink } from "@/components/ui/CtaLink";
import { contact } from "@/data/site";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section id="contato" aria-labelledby="contato-title" className="bg-ink-deep">
      <div className="container-x grid gap-x-16 gap-y-12 py-20 md:py-28 lg:grid-cols-2">
        <div>
          <p className="label-mono mb-5 text-signal">O próximo passo</p>
          <h2
            id="contato-title"
            className="text-h2-sm font-medium md:text-h2"
          >
            Vamos encontrar onde está o seu próximo salto.
          </h2>
          <p className="mt-6 max-w-prose text-lead-sm text-fog-300 md:text-lead">
            Converse com nosso time. Vamos entender seu cenário e identificar as oportunidades que podem transformar
            investimento em crescimento.
          </p>
          <div className="mt-10">
            <CtaLink href={contact.whatsappUrl} track="contato">
              Agendar diagnóstico pelo WhatsApp
            </CtaLink>
          </div>
          <dl className="mt-10 grid gap-5 border-t border-line-dark pt-6 text-sm sm:grid-cols-[auto_1fr] sm:gap-x-12 lg:grid-cols-1 xl:grid-cols-[auto_1fr]">
            <div>
              <dt className="label-mono mb-1 text-fog-400">WhatsApp</dt>
              <dd>
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="contato-telefone"
                  className="text-lg text-fog-200 hover:text-signal"
                >
                  {contact.phoneLabel}
                </a>
              </dd>
            </div>
            <div>
              <dt className="label-mono mb-1 text-fog-400">E-mail</dt>
              <dd>
                <a href={`mailto:${contact.email}`} className="text-lg break-words text-fog-200 hover:text-signal">
                  {contact.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
