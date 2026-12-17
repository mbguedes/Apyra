# Octant Digital — site institucional

Landing page da Octant Digital (octantdigital.com.br). Nuxt 4 + Tailwind CSS 3, deploy na Vercel.

- Design system e regras de layout/movimento: [DESIGN.md](DESIGN.md)
- Conteúdo da página: `app/data/site.ts`
- Seções: `app/components/sections/`

## Desenvolvimento

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção
```

## Medição

Os CTAs de WhatsApp enviam `cta_whatsapp_click` (com `cta_source`) para `window.dataLayer`.
Basta instalar o GTM/GA4 para coletar.
