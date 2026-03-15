export type HeroContent = {
  label: string
  title: string
  description: string
  complementary: string
  ctas: ReadonlyArray<{
    label: string
    href: string
    external?: boolean
    variant?: 'primary' | 'secondary'
  }>
  stats: ReadonlyArray<{ value: string; label: string }>
  terminalLabel: string
  terminal: ReadonlyArray<{ label: string; value: string }>
  spotlights: ReadonlyArray<string>
  floatingCards: ReadonlyArray<{ title: string; value: string }>
}

export type RepoPresentation = {
  title: string
  description: string
  category: string
}

export type SkillCard = {
  name: string
  category: string
}

export type AboutContent = {
  title: string
  description: string
  paragraphs: ReadonlyArray<string>
  highlights: ReadonlyArray<{ title: string; description: string }>
  photos: {
    primarySrc: string
    secondarySrc: string
    primaryAlt: string
    secondaryAlt: string
  }
}

export const githubProfileUrl = 'https://github.com/TeuzLins'

export const githubUserEndpoint = 'https://api.github.com/users/TeuzLins'

export const githubReposEndpoint =
  'https://api.github.com/users/TeuzLins/repos?per_page=100&sort=updated'

export const githubEventsEndpoint =
  'https://api.github.com/users/TeuzLins/events/public?per_page=100'

export const navItems = [
  { label: 'Hero', href: '#top' },
  { label: 'Sobre mim', href: '#sobre' },
  { label: 'Competências', href: '#competencias' },
  { label: 'Experiência', href: '#experiencia' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'GitHub', href: '#github' },
  { label: 'Método', href: '#metodo' },
  { label: 'Estudos', href: '#estudos' },
  { label: 'Contato', href: '#contato' },
] as const

export const hero: HeroContent = {
  label: 'Engenharia backend com foco em clareza de domínio, APIs e escala',
  title:
    'Sou Mateus, Backend Developer focado em construir sistemas escaláveis e APIs robustas.',
  description:
    'Trabalho no desenvolvimento de APIs, modelagem de regras de negócio e integração entre sistemas. Meu foco é criar soluções bem estruturadas, seguras e preparadas para crescer.',
  complementary:
    'Tenho interesse em projetos de backend, APIs e sistemas orientados a dados. Atualmente aprofundo meus conhecimentos em arquitetura de software, escalabilidade e boas práticas de engenharia.',
  ctas: [
    { label: 'Ver projetos', href: '#projetos', variant: 'primary' },
    { label: 'GitHub', href: githubProfileUrl, external: true },
    { label: 'Contato', href: '#contato' },
  ],
  stats: [
    { value: 'SERPRO', label: 'Experiência atual' },
    { value: 'APIs REST', label: 'Linha de atuação' },
    { value: 'Arquitetura', label: 'Eixo de evolução' },
  ],
  terminalLabel: 'mateus.backend',
  terminal: [
    { label: 'cargo_atual', value: 'Backend Developer Intern @ SERPRO' },
    { label: 'foco', value: 'APIs, integração entre sistemas e regras de negócio' },
    { label: 'stack', value: 'Java, Spring Boot, TypeScript, Node.js, SQL e Docker' },
  ],
  spotlights: ['REST', 'SQL', 'JWT', 'Integrações', 'Código escalável'],
  floatingCards: [
    { title: 'Sistemas', value: 'Serviços backend com contratos claros e manutenção previsível' },
    { title: 'Integração', value: 'Conexão entre APIs, dados e fluxos de negócio' },
    { title: 'Postura', value: 'Entrega técnica com base sólida e evolução contínua' },
  ],
}

export const about: AboutContent = {
  title: 'Sobre mim',
  description:
    'Base acadêmica sólida, experiência prática em backend e uma direção técnica clara para sistemas evolutivos.',
  paragraphs: [
    'Sou Mateus, estudante de Análise e Desenvolvimento de Sistemas e atualmente atuo como estagiário backend no SERPRO.',
    'Tenho interesse em desenvolvimento de APIs, integração entre sistemas e construção de soluções backend bem estruturadas.',
    'Busco sempre criar sistemas escaláveis, organizados e preparados para evolução ao longo do tempo, aplicando boas práticas de engenharia de software.',
  ],
  highlights: [
    {
      title: 'Atuação atual',
      description: 'Participação em rotinas de backend em ambiente corporativo, com foco em APIs e manutenção evolutiva.',
    },
    {
      title: 'Formação',
      description: 'Graduação em ADS com aplicação prática constante em projetos, estudos e desenvolvimento profissional.',
    },
    {
      title: 'Direção técnica',
      description: 'Interesse crescente em arquitetura, escalabilidade, integração entre serviços e confiabilidade.',
    },
  ],
  photos: {
    primarySrc: '/images/mateus-formal.jpg',
    secondarySrc: '/images/mateus-profile-close.jpg',
    primaryAlt: 'Mateus usando terno preto e gravata borboleta.',
    secondaryAlt: 'Retrato de Mateus em close.',
  },
}

export const competenciesSection = {
  eyebrow: 'Competências técnicas',
  title: 'Base técnica construída para backend, integração e evolução de sistemas',
  description:
    'A stack atual combina linguagens, frameworks e ferramentas úteis para construir APIs, estruturar regras de negócio e sustentar serviços com clareza.',
} as const

export const technicalSkills: ReadonlyArray<SkillCard> = [
  { name: 'Java', category: 'Linguagens e Frameworks' },
  { name: 'Spring Boot', category: 'Linguagens e Frameworks' },
  { name: 'TypeScript', category: 'Linguagens e Frameworks' },
  { name: 'Node.js', category: 'Linguagens e Frameworks' },
  { name: 'Express', category: 'Linguagens e Frameworks' },
  { name: 'C#', category: 'Linguagens e Frameworks' },
  { name: 'ASP.NET Core', category: 'Linguagens e Frameworks' },
  { name: 'SQL', category: 'Dados e Integração' },
  { name: 'PostgreSQL', category: 'Dados e Integração' },
  { name: 'APIs REST', category: 'Dados e Integração' },
  { name: 'JSON', category: 'Dados e Integração' },
  { name: 'JWT', category: 'Dados e Integração' },
  { name: 'Git', category: 'Ferramentas' },
  { name: 'Docker', category: 'Ferramentas' },
  { name: 'Postman', category: 'Ferramentas' },
  { name: 'Linux', category: 'Ferramentas' },
] as const

export const experienceSection = {
  eyebrow: 'Experiência profissional',
  title: 'Vivência prática em backend com contexto real de engenharia',
  description:
    'A experiência no SERPRO reforça atuação em APIs, integração entre sistemas e construção de serviços com preocupação real de manutenção e evolução.',
} as const

export const experience = {
  company: 'SERPRO',
  role: 'Backend Developer Intern',
  period: 'Atual',
  summary:
    'Atuação em um ambiente profissional onde APIs, integração entre sistemas e qualidade estrutural do backend fazem parte do dia a dia. O objetivo é evoluir serviços com organização, previsibilidade e foco em crescimento sustentável.',
  responsibilities: [
    'Desenvolvimento de APIs REST',
    'Integração entre sistemas',
    'Manutenção e evolução de serviços backend',
    'Aplicação de boas práticas de arquitetura',
    'Desenvolvimento de código estruturado e escalável',
  ],
  notes: [
    {
      title: 'Escopo',
      description: 'Fluxos de backend, integração de serviços e apoio à evolução de soluções com impacto prático.',
    },
    {
      title: 'Práticas',
      description: 'Organização de código, clareza de responsabilidades e atenção à manutenção ao longo do tempo.',
    },
    {
      title: 'Crescimento',
      description: 'Evolução constante em arquitetura de software, modelagem de domínio e qualidade de APIs.',
    },
  ],
} as const

export const projectsSection = {
  eyebrow: 'Projetos principais',
  title: 'Projetos principais',
  description:
    'Repositórios selecionados do GitHub que ajudam a mostrar foco em backend, autenticação, persistência, integrações e estrutura de serviços.',
} as const

export const githubSection = {
  eyebrow: 'GitHub / Estatísticas',
  title: 'GitHub / Estatísticas',
  description:
    'Visão dinâmica dos repositórios públicos, linguagens mais usadas e atividade recente do perfil. O painel é alimentado pela API pública do GitHub.',
  errorTitle: 'Não foi possível carregar os dados do GitHub agora.',
  errorDescription:
    'A integração com a API do GitHub falhou temporariamente. O perfil continua disponível no link abaixo.',
} as const

export const engineeringSection = {
  eyebrow: 'Como eu desenvolvo sistemas',
  title: 'Como eu desenvolvo sistemas',
  description:
    'Minha abordagem prioriza contratos claros, separação de responsabilidades e código que continue legível quando o sistema crescer.',
} as const

export const engineeringApproach = [
  'Estruturação de APIs REST',
  'Separação em camadas (Controller, Service, Repository)',
  'Validação de dados',
  'Modelagem de regras de negócio',
  'Código organizado e fácil de evoluir',
  'Integração entre serviços',
] as const

export const architectureLayers = [
  {
    title: 'Controller',
    description: 'Recebe a requisição, valida entrada e define contratos da API.',
  },
  {
    title: 'Service',
    description: 'Orquestra regras de negócio, fluxos e decisões do domínio.',
  },
  {
    title: 'Repository',
    description: 'Isola persistência, consultas e acesso a dados.',
  },
  {
    title: 'Banco / Integrações',
    description: 'Mantém dados e comunicação com sistemas externos.',
  },
] as const

export const architectureSideNodes = [
  'Validação',
  'JWT e segurança',
  'Logs e integração',
] as const

export const learningSection = {
  eyebrow: 'O que estou estudando',
  title: 'O que estou estudando',
  description:
    'Os próximos passos de estudo estão conectados ao tipo de problema que quero resolver em backend: sistemas mais claros, seguros e preparados para crescer.',
} as const

export const learningTopics = [
  {
    title: 'Clean Architecture',
    description: 'Entender melhor a separação entre domínio, aplicação, infraestrutura e contratos.',
  },
  {
    title: 'Segurança em APIs (JWT)',
    description: 'Aprofundar autenticação, autorização, proteção de rotas e gestão de credenciais.',
  },
  {
    title: 'Docker',
    description: 'Padronizar ambientes, empacotar serviços e simplificar execução e deploy.',
  },
  {
    title: 'Escalabilidade de sistemas',
    description: 'Estudar desenho de serviços, limites de crescimento e decisões para ambientes maiores.',
  },
  {
    title: 'Boas práticas de deploy',
    description: 'Evoluir em publicação, versionamento e operação mais confiável de aplicações.',
  },
  {
    title: 'Cloud computing',
    description: 'Ampliar repertório para infraestrutura moderna, serviços gerenciados e arquitetura em nuvem.',
  },
] as const

export const contactSection = {
  eyebrow: 'Contato',
  title: 'Contato',
  description:
    'Se a oportunidade envolver backend, APIs, integração de sistemas ou evolução de serviços, faz sentido conversar.',
  email: 'mateus.prestes.contato@gmail.com',
  linkedIn:
    'https://www.linkedin.com/in/mateus-de-lima-lins-prestes-304a812b7/',
  mailto:
    'mailto:mateus.prestes.contato@gmail.com?subject=Contato%20sobre%20o%20portfólio%20backend',
} as const

export const footer = {
  copyright: '© 2026 Mateus Lins',
  legalText: 'Condição de uso e direitos autorais.',
  contactLabel: 'Fale comigo:',
  email: 'mateus.prestes.contato@gmail.com',
  links: [
    { label: 'Projetos', href: '#projetos' },
    { label: 'GitHub', href: githubProfileUrl },
    { label: 'Contato', href: '#contato' },
  ],
} as const

export const featuredRepoNames = [
  'CRUDTEUZ',
  'UsersApi_2',
  'UsersApi',
  'FleetCare-API',
  'API-Gym',
  'Gerenciador-de-tarefas',
] as const

export const githubRepoPresentationMap: Record<string, RepoPresentation> = {
  CRUDTEUZ: {
    title: 'CRUDTEUZ',
    description:
      'Aplicação full-stack com autenticação segura, CRUD estruturado e integração consistente entre frontend e backend.',
    category: 'Backend e autenticação',
  },
  UsersApi_2: {
    title: 'UsersApi 2',
    description:
      'Aplicação full-stack focada em gestão segura de usuários, autorização e fluxo de autenticação com API.',
    category: 'API e segurança',
  },
  UsersApi: {
    title: 'UsersApi',
    description:
      'ASP.NET Core Web API com JWT, roles e uma estrutura orientada a autenticação e controle de acesso.',
    category: 'API e autenticação',
  },
  'FleetCare-API': {
    title: 'FleetCare API',
    description:
      'Serviço backend orientado a operações de domínio e manutenção de fluxos ligados a gestão de frota.',
    category: 'Serviço backend',
  },
  'API-Gym': {
    title: 'API Gym',
    description:
      'Aplicação voltada ao gerenciamento de rotinas e dados ligados a contexto fitness, com estrutura full-stack.',
    category: 'API de domínio',
  },
  'Gerenciador-de-tarefas': {
    title: 'Gerenciador de Tarefas',
    description:
      'Projeto em Java voltado à organização de tarefas, operações de domínio e persistência de informações.',
    category: 'Backend em Java',
  },
  AuthApp: {
    title: 'AuthApp',
    description:
      'Fluxo de autenticação e autorização com foco em segurança de acesso e separação de responsabilidades.',
    category: 'Autenticação',
  },
  'PIM4-HortiFrutiMalunga': {
    title: 'HortiFruti Malunga API',
    description:
      'Projeto acadêmico em ASP.NET Core com endpoints para expor e organizar dados de negócio.',
    category: 'API de negócio',
  },
  Demandas_de_Contenciosos: {
    title: 'Demandas de Contenciosos',
    description:
      'Sistema web para gestão e acompanhamento de demandas de forma centralizada e organizada.',
    category: 'Sistema web',
  },
  'Employee-Control_2026': {
    title: 'Controle de Funcionários 2026',
    description:
      'Sistema web com filtros, persistência local e interface para acompanhamento de registros internos.',
    category: 'Gestão interna',
  },
} as const
