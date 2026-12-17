# Octant Digital — Design system da landing page

> Direção aprovada: **A+C · sinal laranja**. É o conceito de instrumento de navegação da Direção A com o wordmark da Direção C.
> Referência visual: https://claude.ai/artifact/LMrzW54Vutij9SVP96ZaU2 (prancha "A+C · sinal laranja")
> Status: **rascunho para aprovação**. Nenhum código é alterado antes do OK.

---

## 1. Tese visual

**Octante** é o instrumento de navegação que determinava a posição exata no oceano, medindo um oitavo do círculo (45°). A Octant faz o mesmo no digital: **posição → rota → resultado**.

Tudo na página deriva disso:

- **Ângulo de 45°.** Aparece no losango do logo, no setor do mostrador do hero e nos marcadores.
- **Linguagem de instrumento.** Coordenadas, graus, índices numerados e fios finos, sempre em fonte mono.
- **Sinal laranja.** Usado com parcimônia. Marca *onde agir*: o ponto no mostrador, o losango, rótulos-chave. Nunca vira fundo de seção.

**Leitura de design** (escala de 1 a 10):

| Critério | Nota | Leitura |
|---|---|---|
| Variação | 4 | Composições sóbrias, com alternância escuro/claro entre seções |
| Movimento | 3 | Pouco e com propósito |
| Densidade | 5 | Conteúdo real e escaneável |
| Dependência de imagens | 2 | A tipografia e o desenho vetorial carregam a página |
| Fidelidade à marca | 9 | Logo, cores e ângulo sempre consistentes |

---

## 2. Cores

| Token | Hex | Uso |
|---|---|---|
| `ink` | `#0F1C24` | Fundo principal (escuro) |
| `ink-deep` | `#0B151B` | Seções de fechamento/rodapé |
| `paper` | `#F2F0EA` | Fundo claro; texto principal no escuro; botão primário |
| `fog-200` | `#D5DDE0` | Texto de destaque secundário no escuro |
| `fog-300` | `#B9C6CC` | Texto corrido no escuro |
| `fog-400` | `#8FA3AC` | Rótulos e legendas no escuro |
| `fog-500` | `#7F939C` | Notas pequenas no escuro (mínimo de 12px) |
| `slate` | `#44545C` | Texto corrido no claro |
| `line-dark` | `rgba(242,240,234,0.10)` | Fios no escuro (0.14 a 0.28 para bordas de botão) |
| `line-light` | `#C9CFCB` | Fios no claro |
| `signal` | `#FF7A45` | Sinal no escuro: losango, setor, rótulos, foco |
| `signal-ink` | `#C2410C` | Sinal como **texto** sobre `paper` |
| `signal-mark` | `#D9541E` | Losango do logo sobre `paper` |

**Contraste (WCAG 2.2 AA)**
- Texto sobre `ink`: `paper` ≈ 15:1, `fog-300` ≈ 9:1, `fog-400` ≈ 6:1, `signal` ≈ 7:1.
- Sobre `paper`: `slate` ≈ 7:1, `signal-ink` ≈ 5:1.
- `#FF7A45` **não** é usado como texto em fundo claro (≈ 2,4:1).

**Proibido:** gradientes de fundo, brilhos (glow), vidro/blur, neon, sombras coloridas.

---

## 3. Tipografia

Uma família só, em dois cortes, carregados via `@nuxt/fonts` (Google):

- **Geist** 400 / 500 / 600: títulos, texto, botões e o logo.
- **Geist Mono** 400 / 500: coordenadas, índices (`01 · Aquisição`), dados e rótulos.

| Estilo | Desktop | Mobile (≤ 640px) | Peso | Altura de linha | Espaçamento entre letras |
|---|---|---|---|---|---|
| Display (h1) | 80px | 44px | 500 | 0.98 | -0.035em |
| H2 | 48px | 34px | 500 | 1.05 | -0.03em |
| H3 | 24px | 20px | 500 | 1.25 | -0.02em |
| Corpo grande | 19px | 17px | 400 | 1.55 | 0 |
| Corpo | 16px | 16px | 400 | 1.6 | 0 |
| Pequeno | 14px | 14px | 400/500 | 1.5 | 0 |
| Mono rótulo | 13px | 12px | 400 | 1.4 | 0.08em |

**Regras**
- `text-wrap: balance` em títulos e `text-wrap: pretty` em parágrafos.
- Frases em caixa normal (sem tudo em maiúsculas). Sem pontos de exclamação. Sem itálico. Nada acima de 600.
- Parágrafos com no máximo cerca de 60 caracteres por linha: `max-width` entre 540 e 560px.
- Usar no máximo 2 tamanhos de título por seção.

---

## 4. Logo (wordmark)

- **Forma:** `◆ octant`, em minúsculas, Geist 600, com espaçamento entre letras de -0.035em.
- **Losango:** um quadrado girado 45°.
  - Lado: cerca de 0,35 × o tamanho da fonte (16px para 46px).
  - Fica centrado na altura das minúsculas (x-height), a 0,3em do texto.
- **Etiqueta `digital`:**
  - Geist Mono 11px, com borda de 1px e raio de 4px.
  - Só no header. Some no favicon e em tamanhos abaixo de 18px.
- **Versões:**
  - Escuro: texto `paper` + losango `signal`.
  - Claro: texto `ink` + losango `signal-mark`.
  - Monocromática: tudo `paper` ou tudo `ink`.
- **Favicon e ícone do app:** só o losango `signal`, sobre `ink`, em um quadrado com raio de 20%.
- **Entregáveis da implementação:**
  - `public/brand/octant-wordmark.svg`, com o texto convertido em contornos para não depender da fonte.
  - Versões clara e escura.
  - `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`.
  - `og-image.png` (1200×630).
- **Área de respiro:** a altura do losango, em todos os lados. Tamanho mínimo: 18px de altura do texto.

---

## 5. Espaço, grid e formas

- **Escala de espaçamento:** 4 · 8 · 12 · 16 · 24 · 32 · 40 · 48 · 64 · 80 · 96 (px). Nada fora dela.
- **Container:** `max-width: 1200px`, com margem lateral de 48px (24px no mobile).
- **Ritmo vertical das seções:**
  - Desktop: 96px.
  - Mobile: 64px.
  - Faixas de prova (logos/clientes): 28px.
- **Raio:**
  - Tags: 4px.
  - Botões e inputs: 8px.
  - Painéis: 12px.
  - Elementos aninhados: raio externo = raio interno + padding.
- **Divisões:** o padrão é **fio de 1px** entre colunas e itens. Cards com fundo e borda só quando o conteúdo é clicável.
- **Sem bordas laterais coloridas.**
- **Alternância de fundos:** `ink` (hero) → faixa de prova → `paper` (desafio) → `ink` → … → `ink-deep` (CTA final e rodapé).

---

## 6. Componentes

| Componente | Especificação |
|---|---|
| **Botão primário** | Fundo `paper`, texto `ink`, Geist 600 16px. Padding de 16px na vertical e 24px na horizontal, raio de 8px, ícone de seta (traço de 2px) à direita. Hover: o fundo vai para `#FFFFFF` e a seta anda 2px. Ao pressionar: `scale(.97)`. |
| **Botão secundário** | Borda `line-dark` 0.28, texto `paper` e as mesmas medidas do primário. Hover: borda `signal`. |
| **Link de texto** | Sublinhado em fio de 1px, a 35% de opacidade. No hover vira `signal`. |
| **Rótulo mono** | Geist Mono 13px `fog-400` (ou `signal-ink` no claro). Formato `NN · Nome`. |
| **Coluna com fio** | Grid de 3, 4 ou 5 colunas separadas por fio de 1px, sem fundo. Cada coluna leva rótulo mono, H3 e corpo. |
| **Lista numerada** | Itens com número mono de 28px de largura e fio inferior. |
| **Mostrador (hero)** | SVG: escala de graus (marcas a cada 3°, maiores a cada 45°), 3 anéis, cruz central, setor de 45° em `signal` com preenchimento de 14% e o losango marcador. Rótulos `000°`, `045°` e `posição → rota → resultado`. Decorativo (`aria-hidden`). |
| **Header** | Fixo, `ink` com fio inferior. No mobile, o menu vira painel de tela cheia. O CTA do header fica sempre visível. |
| **Ícones** | Biblioteca Phosphor (traço regular) ou SVG próprio com traço de 1.5 a 2px. **Nunca emoji.** |

**Estados obrigatórios** em todo elemento interativo:
- `hover`, sempre dentro de `@media (hover:hover) and (pointer:fine)`;
- `:active`;
- `:focus-visible`: anel de 2px `signal`, com afastamento de 3px;
- `disabled`, quando houver.

Área de toque mínima: 44 × 44px.

---

## 7. Movimento

Regras das skills emil e jakub, aplicadas aqui.

- **Por que animar:** o movimento explica estado ou orienta o olhar. Nada de loop infinito, flutuação, pulsação ou brilho.
- **Curva padrão:** `cubic-bezier(0.23, 1, 0.32, 1)` (ease-out). Nunca usar ease-in na interface.
- **Durações:**
  - Hover de cor: 200ms.
  - Pressionar: 160ms.
  - Menu mobile: 280ms na entrada e 200ms na saída.
  - Reveal: 600ms.
- **Propriedades:** só `transform` e `opacity`. Nunca usar `transition: all`.
- **Reveal ao rolar:** o bloco sobe 16px e aparece. Acontece **uma vez** por bloco, com intervalo de 60ms entre itens (no máximo 4 por grupo) e sem bloquear clique.
- **Hero:** ao carregar, o setor de 45° é desenhado uma vez (900ms) e o losango aparece no final. É o único momento "assinatura".
- **`prefers-reduced-motion: reduce`:** sem deslocamento nem desenho. Fica só o fade de opacidade de 150ms, ou nada.
- **Implementação:** CSS + `IntersectionObserver` em um composable `useReveal`. Sem GSAP nem Framer.

---

## 8. Arquitetura da página

Uma oferta, um público em duas camadas, uma ação: **Agendar diagnóstico pelo WhatsApp**.

| # | Seção | Fundo | Conteúdo (fonte) |
|---|---|---|---|
| 1 | Header | ink | Logo, âncoras (Desafio, Método, Soluções, Fundadores) e CTA WhatsApp |
| 2 | Hero | ink | Coordenadas · "Engenharia da performance." · subtítulo para marcas e negócios locais · CTA + "Conhecer o método" · mostrador (apresentação, slide 1) |
| 3 | Prova | ink | Repertório dos fundadores: Amazon · Reckitt · Renault · Sanofi, **com a ressalva obrigatória** (slide 9) |
| 4 | Desafio | paper | "Crescer não é apenas gerar mais leads." · Aquisição / Mensuração / Conversão (slide 3) |
| 5 | Método | ink | Posicionar · Atrair · Mensurar · Converter · Otimizar, em linha com os graus do mostrador (slide 4) |
| 6 | Soluções | paper | 6 especialidades em grid de fios: Mídia full funnel, Branding & design, Data & BI, Auditoria de contas, Desenvolvimento web, RevOps & automação (slide 5) |
| 7 | Mídia | ink | "Apareça para as pessoas certas. No momento certo." · canais e etapas Descoberta → Consideração → Conversão (slide 6) |
| 8 | Dados e IA | ink | 3 camadas (slide 7) + "IA na operação. Pessoas nas decisões." com 4 garantias (guia AI Media Manager, seção 7) |
| 9 | Para quem | paper | Duas colunas: **Marcas em expansão** e **Negócios locais** (clínicas estéticas e odontológicas, comércio e serviços). Mesma operação, escala diferente |
| 10 | Diferenciais | paper | 6 diferenciais em lista numerada (slide 8) + "Não é sobre fazer mais marketing…" (slide 10) |
| 11 | Fundadores | ink | Stefan Fagury e Márcio B. Guedes: texto + espaço para foto (slide 2/9) |
| 12 | Como começamos | ink | Diagnóstico → Mapeamento → Plano de ação → Execução & evolução (slide 11) |
| 13 | CTA final | ink-deep | "Vamos encontrar onde está o seu próximo salto." · WhatsApp (11) 94996-8105 · e-mail (slide 12) |
| 14 | Rodapé | ink-deep | Logo, octantdigital.com.br, contatos, © ano |

**Regras de conteúdo**
- **Fora da página:** números, depoimentos, prazos e preços que não existam de fato. Isso inclui a mensalidade hipotética de R$ 1.500 e os tempos por cliente do guia interno.
- **Placeholders:** um dado que ainda não existe aparece como `[PLACEHOLDER]` no código e nunca vai para produção.
- **Saúde e estética:** a seção para negócios locais não promete resultados. As políticas de publicidade em saúde se aplicam (guia, seção 7).
- **CTA do WhatsApp:** `https://wa.me/5511949968105?text=…`, com mensagem pré-preenchida que identifica a origem ("vim pelo site").

---

## 9. Técnica

- **Stack:** Next.js 16 (App Router) + Tailwind CSS 4. Os tokens acima ficam no bloco `@theme` de `src/app/globals.css`. Fontes via `next/font/google` (Geist e Geist Mono) em `src/app/layout.tsx`.
- **Estrutura:**
  - `src/data/site.ts`: todo o conteúdo, separado do layout.
  - `src/components/brand/`: `BrandLogo` e `HeroDial`.
  - `src/components/ui/`: `CtaLink` e `SectionHeading`.
  - `src/components/layout/`: `Header`, `Footer`, `CookieConsent` e `Interactions`.
  - `src/components/sections/`: uma seção por arquivo.
  - As seções são componentes de servidor. Só são de cliente `Header` (menu), `ContactForm`, `CookieConsent` e `Interactions` (reveal ao rolar + rastreamento de cliques via `data-track`).
- **Gerados em código:** `opengraph-image.tsx` (1200×630), `apple-icon.tsx`, `icon.svg`, `robots.ts` e `sitemap.ts`.
- **Contato:** o formulário não tem backend. Ele monta a mensagem e abre o WhatsApp para o visitante enviar. Para receber por e-mail, é preciso um provedor (ex.: Resend) e uma rota de API.
- **Marca:** canonical em `https://www.octantdigital.com.br` (o domínio sem www redireciona para ele na Vercel) e `theme-color` `#0F1C24`.
- **Medição** (o site precisa provar o que a empresa vende):
  - Eventos `cta_whatsapp_click` com a seção de origem (`cta_source`).
  - Consentimento LGPD no formato do Consent Mode (`consent_update` com `analytics_storage` / `ad_storage`).
  - Camada pronta para GA4/GTM. **Os IDs ficam a definir.**
- **Metas de qualidade:**
  - Lighthouse ≥ 95 em todas as categorias.
  - CLS ≈ 0. Fontes com `font-display: swap` e preload de Geist 500.
  - Testar em 390, 768, 1280 e 1440px.

---

## 10. Checklist de revisão (antes de publicar)

- [ ] Nenhum elemento passa no "teste de remoção" sem perda: cada um tem uma função.
- [ ] Nada que poderia estar em qualquer outro site de agência.
- [ ] Contraste AA verificado, foco visível, navegação por teclado completa.
- [ ] `prefers-reduced-motion` respeitado.
- [ ] Sem emoji, gradiente, glow ou vidro. Sem número inventado.
- [ ] A ressalva dos clientes dos fundadores está visível.
- [ ] Revisões `better-interface`, `audit-ai-design-slop` e `viewport-audit` aplicadas.
