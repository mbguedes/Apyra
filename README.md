# Octant Digital — site institucional

Landing page da Octant Digital ([octantdigital.com.br](https://www.octantdigital.com.br)). Next.js 16 (App Router) + Tailwind CSS 4, deploy na Vercel.

- Design system e regras de layout e movimento: [DESIGN.md](DESIGN.md)
- Conteúdo da página: `src/data/site.ts`
- Seções: `src/components/sections/`

## Desenvolvimento

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Medição

- Os CTAs de WhatsApp (links com `data-track`) enviam `cta_whatsapp_click`, com `cta_source`, para `window.dataLayer`.
- O aviso de cookies registra a escolha do visitante (`consent_update`, no formato do Consent Mode).
- Falta instalar o GTM/GA4 e respeitar esse consentimento na configuração das tags.
