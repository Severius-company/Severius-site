export interface ProductShowcase {
  id: string
  index: string
  category: string
  year: string
  name: string
  line: string
  tint: string
  domain: string
  badge: string
  metrics: { value: string; label: string }[]
  screenTitle: string
  columns: [string, string, string]
  rows: { id: string; col1: string; col2: string; status: string; active?: boolean }[]
  actionLabel: string
  doneLabel: string
  doneMessage: string
}

export interface ServiceItem {
  num: string
  slug: string
  title: string
  description: string
  timeline: string
  tags: string[]
  previews: {
    domain: string
    label: string
    accent: string
    stats: { k: string; v: string }[]
    bars: number[]
    status: string
  }[]
}

export interface ProcessStep {
  num: string
  code: string
  title: string
  description: string
  deliverable: string
}

export interface PlanItem {
  num: string
  slug: string
  name: string
  featured?: boolean
  badge?: string
  summary: string
  duration: string
  includes: string[]
  cta: string
}

export interface TimelineEntry {
  year: string
  hash: string
  title: string
  description: string
}

export interface FaqItem {
  num: string
  question: string
  answer: string
}

export interface SiteCard {
  name: string
  segment: string
  tag: string
  accent: string
  accent2: string
  layout: 'editorial' | 'dashboard' | 'commerce' | 'ai'
  metric: string
}

export interface MobileFrame {
  app: string
  subtitle: string
  accent: string
  status: string
  kpi: string
  kpiLabel: string
  items: string[]
}

export interface SquadMember {
  num: string
  letter: string
  name: string
  role: string
  focus: string
  stack: string[]
  accent: string
  summary: string
}

export const CHAOS_CHIPS = [
  { label: 'planilha_final_v3.xlsx', x: 52, y: 74, r: -2 },
  { label: 'WhatsApp (47)', x: 46, y: 20, r: 1.5 },
  { label: 'e-mail', x: 31, y: 19, r: -3 },
  { label: 'PDF assinado?', x: 82, y: 82, r: 2 },
  { label: 'boleto', x: 52, y: 84, r: -1.5 },
  { label: 'print da tela', x: 21, y: 66, r: 1.2 },
  { label: 'áudio de 4 min', x: 78, y: 85, r: -2.5 },
  { label: 'Drive', x: 18, y: 46, r: -1 },
  { label: 'post-it', x: 83, y: 76, r: 3 },
  { label: 'ligação', x: 88, y: 27, r: -2 },
  { label: 'CRM', x: 66, y: 21, r: 1.8 },
  { label: 'quem aprovou?', x: 54, y: 28, r: -1.2 },
  { label: 'Trello', x: 81, y: 56, r: 2.2 },
  { label: 'nota fiscal', x: 84, y: 19, r: -1.6 },
  { label: 'cadê o link?', x: 35, y: 79, r: 1.4 },
  { label: 'prompt solto', x: 22, y: 31, r: -2.4 },
] as const

export const STORY_CHAPTERS = [
  { id: 'chaos', num: '01', label: 'Improviso', progress: 0.0 },
  { id: 'turn', num: '02', label: 'Sistema', progress: 0.19 },
  { id: 'prod', num: '03', label: 'Produtos', progress: 0.34 },
  { id: 'sites', num: '04', label: 'Sites', progress: 0.67 },
  { id: 'phones', num: '05', label: 'Mobile', progress: 0.81 },
  { id: 'end', num: '06', label: 'Fim', progress: 0.94 },
] as const

export const PRODUCT_SHOWCASES: ProductShowcase[] = [
  {
    id: 'pulso',
    index: '01 / 04',
    category: 'Operações e integrações',
    year: '2026',
    name: 'Pulso Operacional',
    line: 'Pedidos, pagamentos e exceções na mesma fila — a equipe vê o que exige atenção e decide com contexto real.',
    tint: '#2563eb',
    domain: 'pulso.severius.app · demonstração',
    badge: 'Dados fictícios',
    metrics: [
      { value: '24', label: 'pedidos na fila (ex.)' },
      { value: '03', label: 'em revisão humana' },
      { value: '100%', label: 'trilha auditável' },
    ],
    screenTitle: 'Central de Operação · Fila prioritária',
    columns: ['Registro', 'Origem', 'Estado'],
    rows: [
      { id: 'r1', col1: 'Pedido #1048', col2: 'Loja virtual', status: 'Em revisão', active: true },
      { id: 'r2', col1: 'Pedido #1047', col2: 'Integração ERP', status: 'Confirmado' },
      { id: 'r3', col1: 'Pedido #1046', col2: 'Gateway Pix', status: 'Confirmado' },
      { id: 'r4', col1: 'Pedido #1045', col2: 'Webhook NF-e', status: 'Sincronizado' },
    ],
    actionLabel: 'Revisar pedido #1048',
    doneLabel: 'Revisado',
    doneMessage: 'Pedido #1048 aprovado com log de auditoria nesta demonstração.',
  },
  {
    id: 'severius-ai',
    index: '02 / 04',
    category: 'Orquestração de agentes de IA',
    year: '2026',
    name: 'Severius AI',
    line: 'Fluxos com múltiplos agentes especializados, contratos versionados, limites de custo e aprovação humana nos pontos críticos.',
    tint: '#7ee000',
    domain: 'studio.severius.ai · demonstração',
    badge: 'Dados fictícios',
    metrics: [
      { value: '4 nós', label: 'pipeline versionado' },
      { value: 'RBAC', label: 'isolamento de tenant' },
      { value: 'OTel', label: 'tracing por execução' },
    ],
    screenTitle: 'Workflow Studio · Triagem + Verificação',
    columns: ['Agente / Nó', 'Contrato', 'Estado'],
    rows: [
      { id: 'a1', col1: 'Triagem de demanda', col2: 'schema v2.1', status: 'Aguardando run', active: true },
      { id: 'a2', col1: 'Consulta base autorizada', col2: 'RAG + citações', status: 'Pronto' },
      { id: 'a3', col1: 'Validador de política', col2: 'guardrails', status: 'Pronto' },
      { id: 'a4', col1: 'Gate de aprovação', col2: 'revisão humana', status: 'Ativo' },
    ],
    actionLabel: 'Executar workflow',
    doneLabel: 'Concluído',
    doneMessage: 'Workflow executado com 3 citações verificadas e gate humano registrado.',
  },
  {
    id: 'brief-vivo',
    index: '03 / 04',
    category: 'Produto e governança de entregas',
    year: '2026',
    name: 'Brief Vivo',
    line: 'A proposta vira um espaço vivo com decisões, versões, critérios de aceite e aprovação explícita de cada entrega.',
    tint: '#0ea5e9',
    domain: 'brief.severius.app · demonstração',
    badge: 'Dados fictícios',
    metrics: [
      { value: '08', label: 'entregas no ciclo (ex.)' },
      { value: '02', label: 'em aprovação' },
      { value: 'Diff', label: 'escopo versionado' },
    ],
    screenTitle: 'Plano de Entrega · Sprint 03',
    columns: ['Entrega', 'Frente', 'Estado'],
    rows: [
      { id: 'b1', col1: 'Fluxo inicial do painel', col2: 'Design UI/UX', status: 'Em aprovação', active: true },
      { id: 'b2', col1: 'Contrato da API v1', col2: 'Engenharia', status: 'Aceito' },
      { id: 'b3', col1: 'Suíte de acessibilidade', col2: 'Qualidade', status: 'Planejado' },
      { id: 'b4', col1: 'Checklist de lançamento', col2: 'Plataforma', status: 'Planejado' },
    ],
    actionLabel: 'Aprovar fluxo inicial',
    doneLabel: 'Aprovado',
    doneMessage: 'Fluxo inicial aprovado e liberado para implementação nesta demonstração.',
  },
  {
    id: 'conhecimento',
    index: '04 / 04',
    category: 'IA aplicada · Base com fontes',
    year: '2026',
    name: 'Base com Fonte',
    line: 'Assistente interno que consulta somente documentos autorizados e mostra exatamente qual trecho sustenta cada resposta.',
    tint: '#10b981',
    domain: 'docs.severius.ai · demonstração',
    badge: 'Dados fictícios',
    metrics: [
      { value: '16', label: 'documentos indexados (ex.)' },
      { value: '03', label: 'fontes citadas' },
      { value: 'Zero', label: 'alucinação sem fonte' },
    ],
    screenTitle: 'Biblioteca Assistida · Verificação',
    columns: ['Documento', 'Coleção', 'Estado'],
    rows: [
      { id: 'c1', col1: 'Política de acesso v4', col2: 'Governança', status: 'Fonte citada', active: true },
      { id: 'c2', col1: 'Guia de revisão QA', col2: 'Operações', status: 'Fonte citada' },
      { id: 'c3', col1: 'Arquitetura de filas', col2: 'Engenharia', status: 'Disponível' },
      { id: 'c4', col1: 'Glossário do domínio', col2: 'Documentação', status: 'Disponível' },
    ],
    actionLabel: 'Marcar fonte conferida',
    doneLabel: 'Conferida',
    doneMessage: 'Fonte Política de acesso v4 conferida e registrada nesta demonstração.',
  },
]

export const SITE_CARDS: SiteCard[] = [
  { name: 'Severius AI Studio', segment: 'Plataforma de Agentes', tag: 'Web App', accent: '#1c5cff', accent2: '#9eff00', layout: 'ai', metric: 'Editor visual + tracing' },
  { name: 'Pulso Financeiro', segment: 'Gestão Operacional', tag: 'Dashboard', accent: '#2563eb', accent2: '#38bdf8', layout: 'dashboard', metric: 'Fila em tempo real' },
  { name: 'Atlas Editorial', segment: 'Design System & Marca', tag: 'Institucional', accent: '#0f172a', accent2: '#9eff00', layout: 'editorial', metric: 'Narrativa + Motion' },
  { name: 'Núcleo Commerce', segment: 'Experiência B2B', tag: 'Portal Web', accent: '#0ea5e9', accent2: '#22d3ee', layout: 'commerce', metric: 'Checkout sob medida' },
  { name: 'Orbe Analytics', segment: 'Telemetria & BI', tag: 'SaaS', accent: '#6366f1', accent2: '#a855f7', layout: 'dashboard', metric: 'Alertas por anomalia' },
  { name: 'Vértice Legal', segment: 'Base Documental IA', tag: 'RAG Auditável', accent: '#10b981', accent2: '#9eff00', layout: 'ai', metric: 'Respostas com fontes' },
  { name: 'Cadência Studio', segment: 'Lançamento Digital', tag: 'Interativo 3D', accent: '#1d4ed8', accent2: '#60a5fa', layout: 'editorial', metric: 'WebGL + ScrollTrigger' },
  { name: 'Fluxo Pay', segment: 'Conciliação & APIs', tag: 'Fintech UI', accent: '#059669', accent2: '#34d399', layout: 'commerce', metric: 'Webhooks idempotentes' },
]

export const MOBILE_FRAMES: MobileFrame[] = [
  {
    app: 'Pulso Mobile',
    subtitle: 'Aprovações críticas',
    accent: '#2563eb',
    status: '3 pendentes',
    kpi: '14ms',
    kpiLabel: 'sync estado',
    items: ['Pedido #1048 · Revisar', 'Repasse ERP · Ok', 'Alerta SLA · 2m'],
  },
  {
    app: 'Severius Copilot',
    subtitle: 'Agentes com fonte',
    accent: '#9eff00',
    status: 'Online',
    kpi: '3 fontes',
    kpiLabel: 'citadas agora',
    items: ['Resumo do turno', 'Política v4 §2.1', 'Aprovar ação'],
  },
  {
    app: 'Brief Vivo',
    subtitle: 'Checkpoints do sprint',
    accent: '#0ea5e9',
    status: 'Sprint 03',
    kpi: '82%',
    kpiLabel: 'critérios aceitos',
    items: ['Protótipo · Aceito', 'API v1 · Validada', 'Go-live · Pronto'],
  },
  {
    app: 'Radar Operação',
    subtitle: 'Monitoramento 24/7',
    accent: '#10b981',
    status: 'Estável',
    kpi: '0 erros',
    kpiLabel: 'última janela',
    items: ['Fila webhooks · OK', 'Workers · 4 ativos', 'Latência p95 · OK'],
  },
  {
    app: 'Agenda & Fluxo',
    subtitle: 'Rotinas de campo',
    accent: '#6366f1',
    status: 'Offline-first',
    kpi: '12 itens',
    kpiLabel: 'sincronizados',
    items: ['Checklist técnico', 'Assinatura digital', 'Foto com contexto'],
  },
]

export const SERVICES: ServiceItem[] = [
  {
    num: '001.',
    slug: 'sistemas',
    title: 'Sistemas sob medida',
    description: 'Plataformas web, SaaS e ferramentas internas desenhadas para o fluxo real da sua operação — do zero, sem remendo e prontas para escalar.',
    timeline: 'PRAZO MÉDIO 6–12 SEMANAS',
    tags: ['SaaS', 'Back-office', 'Portais', 'Multi-tenant'],
    previews: [
      {
        domain: 'ops.severius.app',
        label: 'Arquitetura & Fila',
        accent: '#2563eb',
        stats: [
          { k: 'FILA', v: '24' },
          { k: 'REVISÃO', v: '03' },
          { k: 'SLA', v: 'OK' },
        ],
        bars: [42, 68, 54, 86, 72, 94],
        status: 'Sincronizado',
      },
      {
        domain: 'portal.severius.app',
        label: 'Painel de Governança',
        accent: '#0ea5e9',
        stats: [
          { k: 'MÓDULOS', v: '06' },
          { k: 'PERFIS', v: 'RBAC' },
          { k: 'LOGS', v: '100%' },
        ],
        bars: [58, 62, 79, 64, 88, 91],
        status: 'Em produção (ex.)',
      },
    ],
  },
  {
    num: '002.',
    slug: 'sites-motion',
    title: 'Sites & Experiências Interativas',
    description: 'Interfaces editoriais de alta performance com GSAP, Three.js e Motion: narrativa em capítulos, 3D leve e acessibilidade preservada em qualquer tela.',
    timeline: 'PRAZO MÉDIO 3–6 SEMANAS',
    tags: ['GSAP', 'Three.js', 'Motion', 'Design System'],
    previews: [
      {
        domain: 'brand.severius.studio',
        label: 'Direção & Motion',
        accent: '#9eff00',
        stats: [
          { k: 'FPS', v: '60' },
          { k: 'WEBGL', v: '3D S' },
          { k: 'A11Y', v: 'AA' },
        ],
        bars: [88, 92, 95, 90, 96, 98],
        status: 'Reduced-motion ready',
      },
      {
        domain: 'showcase.severius.studio',
        label: 'Showcases Vivos',
        accent: '#3b82f6',
        stats: [
          { k: 'BLOCOS', v: '06' },
          { k: 'FALLBACK', v: 'IMG' },
          { k: 'LCP', v: 'ALVO' },
        ],
        bars: [65, 74, 82, 88, 91, 95],
        status: 'Responsivo 320px+',
      },
    ],
  },
  {
    num: '003.',
    slug: 'ia-aplicada',
    title: 'Automação & IA aplicada',
    description: 'Agentes, copilotos e buscas em bases autorizadas com citações verificáveis, contratos de saída e supervisão humana onde a decisão importa.',
    timeline: 'PRAZO MÉDIO 4–8 SEMANAS',
    tags: ['Agentes IA', 'RAG com fontes', 'Integrações', 'Webhooks'],
    previews: [
      {
        domain: 'agents.severius.ai',
        label: 'Orquestração de Agentes',
        accent: '#7ee000',
        stats: [
          { k: 'NODES', v: '04' },
          { k: 'SCHEMA', v: 'JSON' },
          { k: 'GATE', v: 'HUMANO' },
        ],
        bars: [48, 72, 85, 78, 92, 96],
        status: 'Guardrails ativos',
      },
      {
        domain: 'rag.severius.ai',
        label: 'Conhecimento Auditável',
        accent: '#10b981',
        stats: [
          { k: 'FONTES', v: 'CITADAS' },
          { k: 'TENANT', v: 'ISOLADO' },
          { k: 'TRACE', v: 'OTEL' },
        ],
        bars: [60, 76, 80, 84, 90, 93],
        status: 'Base autorizada',
      },
    ],
  },
  {
    num: '004.',
    slug: 'evolucao',
    title: 'Qualidade, Segurança & Evolução',
    description: 'Revisão independente, testes automatizados, observabilidade e ciclos contínuos de melhoria para o sistema continuar confiável depois do lançamento.',
    timeline: 'MODELO CONTÍNUO OU SPRINT',
    tags: ['QA E2E', 'Observabilidade', 'Segurança', 'Performance'],
    previews: [
      {
        domain: 'qa.severius.dev',
        label: 'Verificação Contínua',
        accent: '#6366f1',
        stats: [
          { k: 'E2E', v: 'AUTO' },
          { k: 'AXE', v: 'A11Y' },
          { k: 'DIFF', v: 'REV' },
        ],
        bars: [78, 84, 88, 92, 95, 99],
        status: 'Evidências reais',
      },
      {
        domain: 'telemetry.severius.dev',
        label: 'Saúde em Produção',
        accent: '#0ea5e9',
        stats: [
          { k: 'TRACES', v: 'ON' },
          { k: 'ALERTAS', v: 'ATIVO' },
          { k: 'CUSTO', v: 'MEDIDO' },
        ],
        bars: [70, 75, 81, 86, 89, 94],
        status: 'Monitoramento ativo',
      },
    ],
  },
]

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: '01.',
    code: 'DIAGNÓSTICO',
    title: 'Entender o fluxo real',
    description: 'Mapeamos a operação atual, os gargalos invisíveis e o resultado que precisa mudar. Clareza de negócio antes de qualquer linha de código.',
    deliverable: 'Mapa de fluxo + escopo priorizado',
  },
  {
    num: '02.',
    code: 'ARQUITETURA & UI',
    title: 'Desenhar a solução',
    description: 'Protótipo navegável, sistema visual, contratos de dados e integrações pensados juntos — front, back e IA na mesma mesa.',
    deliverable: 'Protótipo interativo + contratos técnicos',
  },
  {
    num: '03.',
    code: 'SPRINTS',
    title: 'Construir com checkpoints',
    description: 'Ciclos curtos com demonstrações reais, revisão independente e testes automatizados. Você vê o sistema nascer sem surpresa na entrega.',
    deliverable: 'Entregas verificáveis + relatório de testes',
  },
  {
    num: '04.',
    code: 'LANÇAMENTO',
    title: 'Go-live e evolução',
    description: 'Subimos com observabilidade, documentação clara e monitoramento de uso para corrigir atritos e priorizar o próximo avanço.',
    deliverable: 'Produção monitorada + documentação do time',
  },
]

export const STACK_PILLS = [
  'React',
  'Next.js',
  'TypeScript',
  'Node.js',
  'PostgreSQL',
  'GSAP + ScrollTrigger',
  'Three.js / WebGL',
  'Motion',
  'Lenis',
  'Agentes IA',
  'OpenTelemetry',
  'Playwright',
] as const

export const PLANS: PlanItem[] = [
  {
    num: '001.',
    slug: 'start',
    name: 'Sprint MVP',
    summary: 'Para validar um produto novo ou tirar um processo crítico da planilha com rapidez e clareza.',
    duration: '4–6 semanas',
    includes: [
      'Diagnóstico do fluxo real',
      'Protótipo navegável + UI',
      'Primeira versão funcional no ar',
      'Critérios de aceite e testes',
    ],
    cta: 'Quero esse',
  },
  {
    num: '002.',
    slug: 'scale',
    name: 'Sistema Completo',
    featured: true,
    badge: 'MAIS ESCOLHIDO',
    summary: 'Plataforma sob medida com arquitetura robusta, integrações, painéis em tempo real e IA aplicada.',
    duration: '6–12 semanas',
    includes: [
      'Arquitetura, design e motion',
      'Front-end + back-end + dados',
      'Integrações, filas e agentes IA',
      'Documentação e passagem para o time',
    ],
    cta: 'Quero esse',
  },
  {
    num: '003.',
    slug: 'squad',
    name: 'Squad Contínuo',
    summary: 'Evolução mensal de produto, novas features, automações e sustentação com cadência previsível.',
    duration: 'Ciclos mensais',
    includes: [
      'Design, engenharia e QA dedicados',
      'Roadmap vivo com checkpoints',
      'Observabilidade e performance',
      'Revisão de segurança e acessibilidade',
    ],
    cta: 'Conversar sobre squad',
  },
]

export const TIMELINE: TimelineEntry[] = [
  {
    year: 'ETAPA 01',
    hash: 'a1c9f02',
    title: 'Engenharia de software sob medida',
    description: 'Foco em tirar operações complexas de planilhas, trocas de mensagens e controles manuais com sistemas web confiáveis.',
  },
  {
    year: 'ETAPA 02',
    hash: 'b7e4d18',
    title: 'Design, UI/UX e Motion no mesmo time',
    description: 'Produto, direção visual e código deixam de andar separados: quem projeta o fluxo constrói a interface com precisão.',
  },
  {
    year: 'ETAPA 03',
    hash: 'd4a8e61',
    title: 'Integrações, filas e governança',
    description: 'Webhooks idempotentes, trilhas de auditoria, testes automatizados e acessibilidade tratados como padrão de entrega.',
  },
  {
    year: 'ATUAL',
    hash: 'f9b2c77',
    title: 'Severius AI e experiências 3D na web',
    description: 'Orquestração de agentes com revisão humana, bases de conhecimento com fonte e interfaces imersivas com GSAP, Three.js e Motion.',
  },
]

export const FAQ_ITEMS: FaqItem[] = [
  {
    num: '01.',
    question: 'Quanto tempo leva para desenvolver um projeto?',
    answer: 'Depende do escopo, integrações e complexidade. Em geral, um Sprint MVP leva de 4 a 6 semanas e sistemas completos levam de 6 a 12 semanas, sempre com checkpoints reais a cada ciclo.',
  },
  {
    num: '02.',
    question: 'De quem é a propriedade do código e dos dados?',
    answer: '100% da sua empresa. Código-fonte, infraestrutura, bancos de dados e documentação ficam no seu ambiente para o seu time evoluir com autonomia.',
  },
  {
    num: '03.',
    question: 'Posso chegar só com uma ideia ou com um sistema que já existe?',
    answer: 'Os dois cenários funcionam. Quando há apenas uma ideia, o diagnóstico transforma o objetivo em escopo executável. Quando o sistema já roda, mapeamos dependências para evoluir sem parar a operação.',
  },
  {
    num: '04.',
    question: 'Onde faz sentido aplicar IA e agentes no projeto?',
    answer: 'Em triagem, busca em documentos internos, preparação de decisões e automações repetitivas — sempre com base autorizada, fontes citadas e aprovação humana onde há risco.',
  },
  {
    num: '05.',
    question: 'Como vocês garantem qualidade e performance com 3D e animações?',
    answer: 'Seguimos um sistema de movimento com orçamento de tempo, pausa automática fora da tela, limite de pixel ratio no WebGL, respeito a movimento reduzido e fallback estático com a arte original.',
  },
]

export const SQUAD_DISCIPLINES: SquadMember[] = [
  {
    num: '001',
    letter: 'P',
    name: 'Produto & Estratégia',
    role: 'Discovery · Escopo · Critérios de aceite',
    focus: 'Transforma dor operacional em plano executável, priorizando o que move o negócio já no primeiro sprint.',
    stack: ['Discovery', 'Mapeamento de fluxo', 'Roadmap vivo', 'Métricas'],
    accent: '#2563eb',
    summary: 'Alinha negócio, usuários e engenharia antes da primeira linha de código.',
  },
  {
    num: '002',
    letter: 'D',
    name: 'Design UI/UX & Motion',
    role: 'Direção visual · Design System · Coreografia',
    focus: 'Cria interfaces claras, sistemas tipográficos precisos e movimento com intenção usando GSAP, Three.js e Motion.',
    stack: ['Design Systems', 'Prototipagem', 'Motion Design', 'WCAG AA'],
    accent: '#9eff00',
    summary: 'Estética editorial e clareza operacional no mesmo sistema visual.',
  },
  {
    num: '003',
    letter: 'E',
    name: 'Engenharia Fullstack',
    role: 'Web · APIs · Persistência · Integrações',
    focus: 'Constrói aplicações web rápidas, integrações resilientes e filas idempotentes prontas para crescer.',
    stack: ['React / Next.js', 'TypeScript', 'PostgreSQL', 'APIs & Filas'],
    accent: '#0ea5e9',
    summary: 'Código legível, arquitetura modular e entregas verificáveis.',
  },
  {
    num: '004',
    letter: 'A',
    name: 'IA & Orquestração',
    role: 'Severius AI · Agentes · RAG com fontes',
    focus: 'Projeta agentes com contratos estruturados, defesa contra injeção de prompt, rastreio de custo e aprovação humana.',
    stack: ['Multi-agentes', 'RAG Auditável', 'Guardrails', 'Avaliação LLM'],
    accent: '#10b981',
    summary: 'Inteligência artificial aplicada com controle, prova e previsibilidade.',
  },
  {
    num: '005',
    letter: 'Q',
    name: 'Qualidade & Plataforma',
    role: 'QA E2E · Segurança · Observabilidade',
    focus: 'Valida cada entrega com testes automatizados, auditoria de acessibilidade, revisão independente e telemetria.',
    stack: ['Playwright', 'Axe A11y', 'OpenTelemetry', 'Segurança'],
    accent: '#6366f1',
    summary: 'Quem constrói não aprova sozinho: evidência real em cada etapa.',
  },
]
