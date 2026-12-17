// Conteúdo da landing page. Fontes: Apresentação Institucional (slides indicados)
// e Guia Octant AI Media Manager (seção 7). Ver DESIGN.md §8.
// Regra: nada de números, depoimentos, prazos ou preços que não existam de fato.

export const SITE_URL = "https://www.octantdigital.com.br";
export const SITE_TITLE = "Octant Digital — Engenharia da performance";
export const SITE_DESCRIPTION =
  "Estratégia, mídia e tecnologia para transformar presença digital em crescimento mensurável. Mídia full funnel, dados, BI e automação comercial para marcas em expansão e negócios locais.";

const WHATSAPP_NUMBER = "5511949968105";

export function whatsappUrl(message = "Olá, vim pelo site da Octant e quero agendar um diagnóstico.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const contact = {
  whatsappUrl: whatsappUrl(),
  phoneLabel: "(11) 94996-8105",
  phoneE164: "+5511949968105",
  email: "stefan@octantdigital.com.br",
  domain: "octantdigital.com.br",
};

export const nav = [
  { label: "Desafio", href: "#desafio" },
  { label: "Método", href: "#metodo" },
  { label: "Soluções", href: "#solucoes" },
  { label: "Para quem", href: "#para-quem" },
  { label: "Fundadores", href: "#fundadores" },
];

// Slide 9
export const founderBrands = ["Amazon", "Reckitt", "Renault", "Sanofi"];
export const founderBrandsDisclaimer =
  "Experiência dos fundadores, não declaração de carteira atual de clientes.";

// Slide 3
export const challenges = [
  {
    label: "01 · Aquisição",
    title: "Mídia sem direção",
    text: "Campanhas geram tráfego, mas nem sempre atraem intenção real ou os perfis com maior potencial.",
  },
  {
    label: "02 · Mensuração",
    title: "Dados incompletos",
    text: "Sem rastreamento confiável e visão integrada, decisões importantes são tomadas no escuro.",
  },
  {
    label: "03 · Conversão",
    title: "Oportunidades perdidas",
    text: "Respostas lentas, triagem inconsistente e follow-up manual fazem bons leads esfriarem.",
  },
];

// Slide 4
export const methodSteps = [
  { n: "01", angle: "000°", title: "Posicionar", text: "Clareza de marca, mercado e oportunidade." },
  { n: "02", angle: "045°", title: "Atrair", text: "Mídia e campanhas orientadas à intenção." },
  { n: "03", angle: "090°", title: "Mensurar", text: "Dados confiáveis para decisões melhores." },
  { n: "04", angle: "135°", title: "Converter", text: "Processos, automação e inteligência." },
  { n: "05", angle: "180°", title: "Otimizar", text: "Aprendizado contínuo e escala eficiente." },
];

// Slide 5
export const solutions = [
  {
    n: "01",
    title: "Mídia full funnel",
    text: "Estratégia e gestão de campanhas em Social Ads, Google Ads, mídia programática e canais complementares.",
  },
  {
    n: "02",
    title: "Branding & design",
    text: "Identidade visual, direção criativa e experiências digitais que comunicam valor e fortalecem marcas.",
  },
  {
    n: "03",
    title: "Data & BI",
    text: "Dashboards, analytics avançado e Business Intelligence para transformar dados em decisões estratégicas.",
  },
  {
    n: "04",
    title: "Auditoria de contas",
    text: "Diagnóstico de campanhas, tracking e presença digital para identificar oportunidades e desperdícios.",
  },
  {
    n: "05",
    title: "Desenvolvimento web",
    text: "Sites e plataformas sob medida, com foco em experiência, performance, clareza e autoridade.",
  },
  {
    n: "06",
    title: "RevOps & automação",
    text: "Integrações com CRM, agentes de IA, qualificação, nutrição e reativação de oportunidades.",
  },
];

// Slide 6
export const mediaChannels = [
  "Social Ads e plataformas de busca",
  "Programática: display, vídeo, native, áudio e CTV",
  "DOOH e redes complementares",
  "Estratégia full funnel e testes criativos",
  "Otimização contínua de orçamento e audiência",
];

export const mediaStages = [
  { title: "Descoberta", text: "Alcance e atenção", width: "100%" },
  { title: "Consideração", text: "Interesse e intenção", width: "66%" },
  { title: "Conversão", text: "Ação e resultado", width: "36%" },
];

// Slide 7
export const dataLayers = [
  {
    label: "Camada 01",
    title: "Mensuração confiável",
    text: "Tracking server-side, analytics e integrações para reduzir perdas de rastreio e dar contexto aos resultados.",
  },
  {
    label: "Camada 02",
    title: "Visibilidade de negócio",
    text: "Dashboards e indicadores integrados para acompanhar investimento, qualidade e evolução do funil.",
  },
  {
    label: "Camada 03",
    title: "Automação inteligente",
    text: "CRM, agentes de IA, triagem, nutrição, follow-up e reativação de oportunidades.",
  },
];

// Guia AI Media Manager, seção 7 (só as garantias, sem detalhes internos)
export const aiGuarantees = [
  "Aprovação humana antes de publicar",
  "Teto de orçamento definido por cliente",
  "Registro de cada alteração feita",
  "Alertas e pausa imediata das automações",
];

// Público em duas camadas (decisão de 17/12/2026)
export const audiences = [
  {
    label: "Marcas em expansão",
    title: "Para operações que já investem em mídia e precisam de mais controle.",
    items: [
      "Mídia full funnel e programática",
      "Tracking server-side, analytics e BI",
      "Integração entre marketing, CRM e vendas",
      "Auditoria de contas e plano de eficiência",
    ],
  },
  {
    label: "Negócios locais",
    title: "Para clínicas, comércio e serviços que querem transformar anúncios em contatos.",
    items: [
      "Google Ads e Meta Ads para ligações, mensagens e visitas",
      "WhatsApp e agendamentos medidos de ponta a ponta",
      "Relatório semanal claro, sem jargão",
      "Atenção às regras de publicidade em saúde e estética",
    ],
  },
];

// Slide 8
export const differentials = [
  { title: "Visão integrada", text: "Mídia, dados, tecnologia e vendas conectados em uma mesma lógica de crescimento." },
  { title: "Decisão data-driven", text: "Recomendações baseadas em métricas, contexto e impacto para o negócio, não em achismos." },
  { title: "Agilidade com método", text: "Mentalidade lean, ciclos de melhoria e priorização do que gera valor." },
  { title: "Transparência real", text: "Dashboards, relatórios e comunicação direta para acompanhar o que está sendo feito." },
  { title: "Ponta a ponta", text: "Da estratégia e aquisição à experiência digital, mensuração e automação." },
  { title: "Foco em eficiência", text: "Atenção à qualidade da demanda, à conversão e à rentabilidade do investimento." },
];

// Slide 11
export const startSteps = [
  { title: "Diagnóstico", text: "Analisamos mídia, tracking, jornada e fluxo comercial." },
  { title: "Mapeamento", text: "Identificamos gargalos, oportunidades e prioridades." },
  { title: "Plano de ação", text: "Definimos entregas, indicadores e próximos passos." },
  { title: "Execução & evolução", text: "Implementamos, acompanhamos e otimizamos continuamente." },
];

// Formulário de contato (opções herdadas do site anterior)
export const contactSources = ["Google", "Instagram", "LinkedIn", "Indicação", "Outros"];
export const contactSubjects = ["Diagnóstico", "Consultoria", "Projetos", "Parcerias", "Outros"];
