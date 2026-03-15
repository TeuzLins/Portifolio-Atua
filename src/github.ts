import {
  featuredRepoNames,
  githubEventsEndpoint,
  githubProfileUrl,
  githubRepoPresentationMap,
  githubReposEndpoint,
  githubUserEndpoint,
} from './data'

type GitHubApiUser = {
  avatar_url: string
  followers: number
  html_url: string
  name: string | null
  public_repos: number
  updated_at: string
}

type GitHubApiRepo = {
  archived: boolean
  description: string | null
  fork: boolean
  html_url: string
  id: number
  language: string | null
  name: string
  stargazers_count: number
  topics: string[]
  updated_at: string
}

type GitHubApiEvent = {
  created_at: string
  id: string
  payload: {
    commits?: Array<{ sha: string }>
    ref_type?: string
  }
  repo: { name: string }
  type: string
}

export type PortfolioRepo = {
  id: number
  name: string
  title: string
  description: string
  htmlUrl: string
  stars: number
  updatedAtLabel: string
  techTags: string[]
  category: string
  featured: boolean
}

export type GitHubLanguageStat = {
  name: string
  share: number
  weight: number
}

export type GitHubRecentActivity = {
  id: string
  title: string
  repoName: string
  detail: string
  createdAtLabel: string
}

export type GitHubActivityDay = {
  date: string
  label: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
}

export type GitHubStats = {
  avatarUrl: string
  followers: number
  lastUpdatedLabel: string
  profileName: string
  profileUrl: string
  publicRepoCount: number
  recentActivity: GitHubRecentActivity[]
  topLanguages: GitHubLanguageStat[]
  totalStars: number
  weeklyActivity: GitHubActivityDay[]
}

export type GitHubPortfolioData = {
  repos: PortfolioRepo[]
  stats: GitHubStats
  noticeMessage: string | null
}

const CACHE_KEY = 'portfolio-github-cache-v3'
const RATE_LIMIT_NOTICE =
  'GitHub em modo de contingencia: exibindo dados salvos/localmente enquanto o limite publico da API e renovado.'

const fallbackFeaturedRepos: PortfolioRepo[] = [
  {
    id: 1,
    name: 'CRUDTEUZ',
    title: 'CRUDTEUZ',
    description:
      'Aplicação full-stack com autenticação segura, CRUD estruturado e integração consistente entre frontend e backend.',
    htmlUrl: `${githubProfileUrl}/CRUDTEUZ`,
    stars: 0,
    updatedAtLabel: 'Atualizado recentemente',
    techTags: ['JavaScript', 'Node.js', 'Autenticação', 'CRUD'],
    category: 'Backend e autenticação',
    featured: true,
  },
  {
    id: 2,
    name: 'UsersApi_2',
    title: 'UsersApi 2',
    description:
      'Aplicação full-stack focada em gestão segura de usuários, autorização e fluxo de autenticação com API.',
    htmlUrl: `${githubProfileUrl}/UsersApi_2`,
    stars: 0,
    updatedAtLabel: 'Atualizado recentemente',
    techTags: ['C#', 'ASP.NET Core', 'JWT', 'API'],
    category: 'API e segurança',
    featured: true,
  },
  {
    id: 3,
    name: 'UsersApi',
    title: 'UsersApi',
    description:
      'ASP.NET Core Web API com JWT, roles e uma estrutura orientada a autenticação e controle de acesso.',
    htmlUrl: `${githubProfileUrl}/UsersApi`,
    stars: 0,
    updatedAtLabel: 'Atualizado recentemente',
    techTags: ['C#', 'ASP.NET Core', 'JWT', 'Roles'],
    category: 'API e autenticação',
    featured: true,
  },
  {
    id: 4,
    name: 'FleetCare-API',
    title: 'FleetCare API',
    description:
      'Serviço backend orientado a operações de domínio e manutenção de fluxos ligados a gestão de frota.',
    htmlUrl: `${githubProfileUrl}/FleetCare-API`,
    stars: 0,
    updatedAtLabel: 'Atualizado recentemente',
    techTags: ['TypeScript', 'API', 'Node.js', 'Domínio'],
    category: 'Serviço backend',
    featured: true,
  },
  {
    id: 5,
    name: 'API-Gym',
    title: 'API Gym',
    description:
      'Aplicação voltada ao gerenciamento de rotinas e dados ligados a contexto fitness, com estrutura full-stack.',
    htmlUrl: `${githubProfileUrl}/API-Gym`,
    stars: 0,
    updatedAtLabel: 'Atualizado recentemente',
    techTags: ['TypeScript', 'API', 'Backend', 'Dados'],
    category: 'API de domínio',
    featured: true,
  },
  {
    id: 6,
    name: 'Gerenciador-de-tarefas',
    title: 'Gerenciador de Tarefas',
    description:
      'Projeto em Java voltado à organização de tarefas, operações de domínio e persistência de informações.',
    htmlUrl: `${githubProfileUrl}/Gerenciador-de-tarefas`,
    stars: 0,
    updatedAtLabel: 'Atualizado recentemente',
    techTags: ['Java', 'Persistência', 'Backend', 'Domínio'],
    category: 'Backend em Java',
    featured: true,
  },
]

const fallbackStats: GitHubStats = {
  avatarUrl: 'https://avatars.githubusercontent.com/u/163695559?v=4',
  followers: 9,
  lastUpdatedLabel: 'Atualizado em 14 mar. 2026, 02:48',
  profileName: 'Mateus Lins',
  profileUrl: githubProfileUrl,
  publicRepoCount: 16,
  recentActivity: [
    {
      id: 'fallback-1',
      title: 'Push realizado',
      repoName: 'CRUDTEUZ',
      detail: 'Atualização recente no repositório principal.',
      createdAtLabel: '14 mar. 2026, 02:48',
    },
    {
      id: 'fallback-2',
      title: 'API em evolução',
      repoName: 'UsersApi_2',
      detail: 'Ajustes no fluxo de autenticação e estrutura da API.',
      createdAtLabel: '13 mar. 2026, 22:10',
    },
    {
      id: 'fallback-3',
      title: 'Serviço atualizado',
      repoName: 'FleetCare-API',
      detail: 'Incrementos recentes em backend e regras de domínio.',
      createdAtLabel: '12 mar. 2026, 19:35',
    },
    {
      id: 'fallback-4',
      title: 'Projeto em atividade',
      repoName: 'API-Gym',
      detail: 'Movimentação recente em estrutura de aplicação e dados.',
      createdAtLabel: '10 mar. 2026, 21:14',
    },
    {
      id: 'fallback-5',
      title: 'Código atualizado',
      repoName: 'Gerenciador-de-tarefas',
      detail: 'Refino de lógica e manutenção do projeto em Java.',
      createdAtLabel: '07 mar. 2026, 18:22',
    },
  ],
  topLanguages: [
    { name: 'JavaScript', share: 20, weight: 3 },
    { name: 'HTML', share: 20, weight: 3 },
    { name: 'C#', share: 20, weight: 3 },
    { name: 'TypeScript', share: 20, weight: 3 },
    { name: 'CSS', share: 13, weight: 2 },
  ],
  totalStars: 0,
  weeklyActivity: buildWeeklyActivityFromDates([
    '2026-03-14',
    '2026-03-14',
    '2026-03-14',
    '2026-03-13',
    '2026-03-12',
    '2026-03-10',
    '2026-03-07',
  ]),
}

function getFallbackPortfolioData(): GitHubPortfolioData {
  return {
    repos: fallbackFeaturedRepos,
    stats: fallbackStats,
    noticeMessage: RATE_LIMIT_NOTICE,
  }
}

async function fetchJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, {
    headers: {
      Accept: 'application/vnd.github+json',
    },
    signal,
  })

  if (!response.ok) {
    throw new Error(`GitHub API respondeu com status ${response.status}`)
  }

  return response.json() as Promise<T>
}

function readCache() {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY)

    if (!raw) {
      return null
    }

    return JSON.parse(raw) as GitHubPortfolioData
  } catch {
    return null
  }
}

function writeCache(data: GitHubPortfolioData) {
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(data))
  } catch {
    // Ignore cache write failures in restrictive browsers.
  }
}

function formatRepoName(name: string) {
  return name.replace(/[-_]/g, ' ')
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(value))
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))
}

function inferCategory(repo: GitHubApiRepo, techTags: string[]) {
  const haystack = `${repo.name} ${repo.description ?? ''} ${techTags.join(' ')}`.toLowerCase()

  if (/(api|auth|jwt|backend|crud|asp\.net)/.test(haystack)) {
    return 'API e backend'
  }

  if (/(java|spring|c#|typescript|node|sql|docker)/.test(haystack)) {
    return 'Serviços e domínio'
  }

  if (/(html|css|landing|portfolio|interface|visual)/.test(haystack)) {
    return 'Interface web'
  }

  return 'Projeto de software'
}

function buildTechTags(repo: GitHubApiRepo) {
  const haystack = `${repo.name} ${repo.description ?? ''} ${repo.topics.join(' ')}`.toLowerCase()
  const inferred = [
    ['spring', 'Spring Boot'],
    ['asp.net', 'ASP.NET Core'],
    ['c#', 'C#'],
    ['typescript', 'TypeScript'],
    ['node', 'Node.js'],
    ['postgres', 'PostgreSQL'],
    ['jwt', 'JWT'],
    ['docker', 'Docker'],
    ['java', 'Java'],
  ]
    .filter(([pattern]) => haystack.includes(pattern))
    .map(([, label]) => label)

  const tags = [
    repo.language,
    ...inferred,
    ...repo.topics.slice(0, 2),
  ].filter((value): value is string => Boolean(value))

  const uniqueTags = Array.from(new Set(tags))

  return uniqueTags.length > 0
    ? uniqueTags.slice(0, 4)
    : ['Repositório público']
}

function adaptRepo(repo: GitHubApiRepo): PortfolioRepo {
  const presentation = githubRepoPresentationMap[repo.name]
  const techTags = buildTechTags(repo)

  return {
    id: repo.id,
    name: repo.name,
    title: presentation?.title ?? formatRepoName(repo.name),
    description:
      presentation?.description ??
      repo.description ??
      'Repositório público sem descrição cadastrada.',
    htmlUrl: repo.html_url,
    stars: repo.stargazers_count,
    updatedAtLabel: `Atualizado em ${formatDate(repo.updated_at)}`,
    techTags,
    category: presentation?.category ?? inferCategory(repo, techTags),
    featured: (featuredRepoNames as readonly string[]).includes(repo.name),
  }
}

function buildTopLanguages(repos: GitHubApiRepo[]) {
  const aggregate = new Map<string, number>()

  repos.forEach((repo) => {
    if (!repo.language) {
      return
    }

    aggregate.set(repo.language, (aggregate.get(repo.language) ?? 0) + 1)
  })

  const total = Array.from(aggregate.values()).reduce((sum, value) => sum + value, 0)

  return Array.from(aggregate.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, weight]) => ({
      name,
      weight,
      share: total > 0 ? Math.round((weight / total) * 100) : 0,
    }))
}

function formatRepoShortName(repoName: string) {
  return repoName.replace(/^TeuzLins\//, '')
}

function normaliseEventLabel(event: GitHubApiEvent) {
  if (event.type === 'PushEvent') {
    const commitsCount = event.payload.commits?.length ?? 0
    const suffix = commitsCount > 0 ? `com ${commitsCount} commit${commitsCount > 1 ? 's' : ''}` : ''

    return {
      title: 'Push realizado',
      detail: suffix.length > 0 ? suffix : 'Atualização de código no repositório',
    }
  }

  if (event.type === 'CreateEvent') {
    const refType = event.payload.ref_type ?? 'recurso'

    return {
      title: 'Estrutura criada',
      detail: `Criação de ${refType} no projeto`,
    }
  }

  if (event.type === 'PullRequestEvent') {
    return {
      title: 'Pull request em atividade',
      detail: 'Movimentação em fluxo de revisão e integração',
    }
  }

  if (event.type === 'IssuesEvent') {
    return {
      title: 'Issue atualizada',
      detail: 'Acompanhamento de item aberto no repositório',
    }
  }

  return {
    title: event.type.replace(/Event$/, ''),
    detail: 'Atividade pública registrada no GitHub',
  }
}

function buildRecentActivity(events: GitHubApiEvent[]) {
  return events.slice(0, 5).map((event) => {
    const labels = normaliseEventLabel(event)

    return {
      id: event.id,
      title: labels.title,
      repoName: formatRepoShortName(event.repo.name),
      detail: labels.detail,
      createdAtLabel: formatDateTime(event.created_at),
    }
  })
}

function buildWeeklyActivityFromDates(dates: string[]): GitHubActivityDay[] {
  const today = new Date()
  const counts = new Map<string, number>()

  dates.forEach((date) => {
    counts.set(date, (counts.get(date) ?? 0) + 1)
  })

  const lastTwelveWeeks = Array.from({ length: 84 }, (_, index) => {
    const date = new Date(today)
    date.setDate(today.getDate() - (83 - index))

    const key = date.toISOString().slice(0, 10)
    const count = counts.get(key) ?? 0

    return {
      date: key,
      count,
      label: new Intl.DateTimeFormat('pt-BR', {
        day: '2-digit',
        month: 'short',
      }).format(date),
    }
  })

  const peak = Math.max(...lastTwelveWeeks.map((day) => day.count), 0)

  return lastTwelveWeeks.map((day) => ({
    ...day,
    level:
      day.count === 0
        ? 0
        : peak <= 1
          ? 4
          : day.count >= peak
            ? 4
            : day.count >= peak * 0.66
              ? 3
              : day.count >= peak * 0.33
                ? 2
                : 1,
  }))
}

function buildWeeklyActivity(events: GitHubApiEvent[]) {
  return buildWeeklyActivityFromDates(
    events.map((event) => new Date(event.created_at).toISOString().slice(0, 10)),
  )
}

function buildPortfolioDataFromLive(params: {
  profile?: GitHubApiUser
  repos?: GitHubApiRepo[]
  events?: GitHubApiEvent[]
  noticeMessage: string | null
}) {
  const liveRepos = params.repos?.filter((repo) => !repo.fork && !repo.archived) ?? []
  const repos = liveRepos.length > 0
    ? liveRepos.map((repo) => adaptRepo(repo))
    : fallbackFeaturedRepos
  const totalStars = repos.reduce((sum, repo) => sum + repo.stars, 0)
  const topLanguages = liveRepos.length > 0
    ? buildTopLanguages(liveRepos)
    : fallbackStats.topLanguages
  const recentActivity = params.events && params.events.length > 0
    ? buildRecentActivity(params.events)
    : fallbackStats.recentActivity
  const weeklyActivity = params.events && params.events.length > 0
    ? buildWeeklyActivity(params.events)
    : fallbackStats.weeklyActivity

  return {
    repos,
    stats: {
      avatarUrl: params.profile?.avatar_url ?? fallbackStats.avatarUrl,
      followers: params.profile?.followers ?? fallbackStats.followers,
      lastUpdatedLabel: params.profile
        ? `Atualizado em ${formatDateTime(params.profile.updated_at)}`
        : fallbackStats.lastUpdatedLabel,
      profileName: params.profile?.name ?? fallbackStats.profileName,
      profileUrl: params.profile?.html_url ?? fallbackStats.profileUrl,
      publicRepoCount: params.profile?.public_repos ?? fallbackStats.publicRepoCount,
      recentActivity,
      topLanguages,
      totalStars,
      weeklyActivity,
    },
    noticeMessage: params.noticeMessage,
  } satisfies GitHubPortfolioData
}

export async function fetchGitHubPortfolioData(signal?: AbortSignal) {
  try {
    const [profileResult, reposResult, eventsResult] = await Promise.allSettled([
      fetchJson<GitHubApiUser>(githubUserEndpoint, signal),
      fetchJson<GitHubApiRepo[]>(githubReposEndpoint, signal),
      fetchJson<GitHubApiEvent[]>(githubEventsEndpoint, signal),
    ])

    const profile = profileResult.status === 'fulfilled' ? profileResult.value : undefined
    const repos = reposResult.status === 'fulfilled' ? reposResult.value : undefined
    const events = eventsResult.status === 'fulfilled' ? eventsResult.value : undefined

    if (!profile && !repos && !events) {
      throw new Error('GitHub indisponível no momento.')
    }

    const noticeMessage =
      profileResult.status === 'rejected' ||
      reposResult.status === 'rejected' ||
      eventsResult.status === 'rejected'
        ? RATE_LIMIT_NOTICE
        : null

    const data = buildPortfolioDataFromLive({
      profile,
      repos,
      events,
      noticeMessage,
    })

    writeCache(data)

    return data
  } catch {
    const cached = readCache()

    if (cached) {
      return {
        ...cached,
        noticeMessage: RATE_LIMIT_NOTICE,
      }
    }

    return getFallbackPortfolioData()
  }
}

export function getFeaturedRepos(repos: PortfolioRepo[]) {
  const repoMap = new Map(repos.map((repo) => [repo.name, repo]))

  const orderedFeaturedRepos = featuredRepoNames
    .map((repoName) => repoMap.get(repoName))
    .filter((repo): repo is PortfolioRepo => Boolean(repo))

  return orderedFeaturedRepos.length > 0
    ? orderedFeaturedRepos
    : repos.slice(0, 6)
}
