"use client";

// Formulário de contato. Não há backend de e-mail: o envio abre o WhatsApp da Octant
// com a mensagem já montada, e o visitante só confirma o envio lá. Assim nenhuma
// mensagem se perde (o formulário anterior apenas exibia um alerta).
import { useState } from "react";
import { ArrowIcon } from "@/components/ui/CtaLink";
import { contactSources, contactSubjects, whatsappUrl } from "@/data/site";
import { trackCta } from "@/lib/track";

const field =
  "w-full rounded-lg border border-paper/20 bg-ink px-4 py-3 text-base text-paper placeholder:text-fog-500 transition-colors duration-200 ease-out hover:border-paper/35 focus:border-signal focus:outline-none";
const labelCls = "mb-2 block text-sm text-fog-300";

function Select({ id, name, value, onChange, options }: {
  id: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: string[];
}) {
  return (
    <div className="relative">
      <select id={id} name={name} value={value} onChange={onChange} className={`${field} appearance-none pr-10`}>
        <option value="">Selecione</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <svg
        className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-fog-400"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6 9l6 6 6-6" />
      </svg>
    </div>
  );
}

export function ContactForm() {
  const [form, setForm] = useState({ name: "", subject: "", source: "", message: "" });

  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const lines = [`Olá, sou ${form.name.trim()} e vim pelo site da Octant.`];
    if (form.subject) lines.push(`Assunto: ${form.subject}`);
    if (form.source) lines.push(`Como cheguei: ${form.source}`);
    lines.push("", form.message.trim());
    trackCta("formulario");
    window.open(whatsappUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={onSubmit} className="rounded-xl border border-line-dark bg-ink p-6 [color-scheme:dark] md:p-8" aria-label="Formulário de contato">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="cf-name" className={labelCls}>
            Nome
          </label>
          <input id="cf-name" name="name" required autoComplete="name" value={form.name} onChange={update} className={field} />
        </div>
        <div>
          <label htmlFor="cf-subject" className={labelCls}>
            Assunto
          </label>
          <Select id="cf-subject" name="subject" value={form.subject} onChange={update} options={contactSubjects} />
        </div>
        <div>
          <label htmlFor="cf-source" className={labelCls}>
            Como chegou até nós
          </label>
          <Select id="cf-source" name="source" value={form.source} onChange={update} options={contactSources} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-message" className={labelCls}>
            Mensagem
          </label>
          <textarea
            id="cf-message"
            name="message"
            required
            rows={4}
            value={form.message}
            onChange={update}
            placeholder="Conte rapidamente sobre o seu negócio e o que quer melhorar."
            className={`${field} resize-y`}
          />
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="submit"
          className="group inline-flex min-h-12 items-center gap-2.5 rounded-lg bg-paper px-6 py-3.5 text-base font-semibold text-ink transition-[transform,background-color] duration-200 ease-out hover:bg-white active:scale-[0.97]"
        >
          Enviar pelo WhatsApp
          <ArrowIcon />
        </button>
        <p className="text-sm text-fog-400">Abre o WhatsApp com a mensagem pronta para você enviar.</p>
      </div>
    </form>
  );
}
