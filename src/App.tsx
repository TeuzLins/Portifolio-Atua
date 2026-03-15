import { startTransition, useEffect, useState } from 'react'
import { BackgroundFX } from './components/BackgroundFX'
import { ActivityHeatmap } from './components/ActivityHeatmap'
import { GitHubRepoCard } from './components/GitHubRepoCard'
import { Hero3D } from './components/Hero3D'
import { Section } from './components/Section'
import { TechIcon } from './components/TechIcon'
import {
  about,
  architectureLayers,
  architectureSideNodes,
  competenciesSection,
  contactSection,
  engineeringApproach,
  engineeringSection,
  experience,
  experienceSection,
  footer,
  githubProfileUrl,
  githubSection,
  hero,
  learningSection,
  learningTopics,
  navItems,
  projectsSection,
  technicalSkills,
} from './data'
import {
  fetchGitHubPortfolioData,
  getFeaturedRepos,
  type GitHubStats,
  type PortfolioRepo,
} from './github'

type GitHubState = {
  status: 'loading' | 'ready' | 'error'
  repos: PortfolioRepo[]
  stats: GitHubStats | null
  errorMessage: string | null
  noticeMessage: string | null
}

const loadingCards = [0, 1, 2, 3, 4, 5]

function LoadingCard({ featured = false }: { featured?: boolean }) {
  return (
    <article className="panel animate-pulse p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="w-full space-y-3">
          <div className="h-6 w-40 rounded-full bg-white/10" />
          <div className={featured ? 'h-10 w-4/5 rounded-2xl bg-white/10' : 'h-8 w-2/3 rounded-2xl bg-white/10'} />
        </div>
        <div className="h-11 w-11 rounded-2xl bg-white/10" />
      </div>

      <div className="mt-5 h-20 rounded-[22px] bg-white/[0.08]" />

      <div className="mt-6 flex flex-wrap gap-2">
        <div className="h-8 w-20 rounded-full bg-white/10" />
        <div className="h-8 w-24 rounded-full bg-white/10" />
        <div className="h-8 w-16 rounded-full bg-white/10" />
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="h-8 w-44 rounded-full bg-white/10" />
        <div className="h-11 w-36 rounded-full bg-white/10" />
      </div>
    </article>
  )
}

function LoadingStatCard() {
  return (
    <article className="panel animate-pulse p-6">
      <div className="h-5 w-28 rounded-full bg-white/10" />
      <div className="mt-5 h-10 w-32 rounded-2xl bg-white/10" />
      <div className="mt-5 h-4 w-40 rounded-full bg-white/10" />
    </article>
  )
}

function App() {
  const [githubState, setGitHubState] = useState<GitHubState>({
    status: 'loading',
    repos: [],
    stats: null,
    errorMessage: null,
    noticeMessage: null,
  })
  const [emailCopied, setEmailCopied] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function loadPortfolioData() {
      try {
        const portfolioData = await fetchGitHubPortfolioData(controller.signal)

        startTransition(() => {
          setGitHubState({
            status: 'ready',
            repos: portfolioData.repos,
            stats: portfolioData.stats,
            errorMessage: null,
            noticeMessage: portfolioData.noticeMessage,
          })
        })
      } catch (error) {
        if (controller.signal.aborted) {
          return
        }

        const errorMessage =
          error instanceof Error
            ? error.message
            : 'Falha ao carregar os dados do GitHub.'

        startTransition(() => {
          setGitHubState({
            status: 'error',
            repos: [],
            stats: null,
            errorMessage,
            noticeMessage: null,
          })
        })
      }
    }

    loadPortfolioData()

    return () => controller.abort()
  }, [])

  const featuredRepos = getFeaturedRepos(githubState.repos).slice(0, 6)

  async function handleCopyEmail() {
    try {
      await window.navigator.clipboard.writeText(contactSection.email)
      setEmailCopied(true)
      window.setTimeout(() => setEmailCopied(false), 2200)
    } catch {
      setEmailCopied(false)
    }
  }

  return (
    <div className="app-shell">
      <BackgroundFX />

      <div className="relative z-10">
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[rgba(7,14,26,0.72)] backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
            <a href="#top" className="flex items-center gap-3">
              <span className="brand-badge">M</span>
              <p className="font-heading text-sm font-semibold uppercase tracking-[0.38em] text-white/90">
                BACKEND DEVELOPER
              </p>
            </a>

            <nav className="hidden items-center gap-4 xl:flex">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className="nav-link">
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href={githubProfileUrl}
              rel="noreferrer"
              target="_blank"
              className="button-secondary hidden sm:inline-flex"
            >
              Abrir GitHub
            </a>
          </div>
        </header>

        <main id="top" className="mx-auto max-w-6xl px-6 pb-24 pt-8 sm:pt-10">
          <Hero3D hero={hero} />

          <Section
            id="sobre"
            eyebrow="Sobre mim"
            title={about.title}
            description={about.description}
          >
            <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
              <div className="photo-stack">
                <div className="photo-stack-badge">SERPRO · Backend</div>

                <article className="portrait-frame portrait-frame-primary">
                  <img
                    src={about.photos.primarySrc}
                    alt={about.photos.primaryAlt}
                    className="portrait-image portrait-image-primary"
                  />
                </article>

                <article className="portrait-frame portrait-frame-secondary">
                  <img
                    src={about.photos.secondarySrc}
                    alt={about.photos.secondaryAlt}
                    className="portrait-image portrait-image-secondary"
                  />
                </article>
              </div>

              <article className="panel p-8 md:p-10">
                <div className="space-y-5">
                  {about.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-base leading-8 text-slate-100/90">
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="mt-8 grid gap-4 md:grid-cols-3">
                  {about.highlights.map((item) => (
                    <div key={item.title} className="glass-card p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200/80">
                        {item.title}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </Section>

          <Section
            id="competencias"
            eyebrow={competenciesSection.eyebrow}
            title={competenciesSection.title}
            description={competenciesSection.description}
          >
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {technicalSkills.map((skill) => (
                <article key={`${skill.category}-${skill.name}`} className="skill-card glass-card p-5">
                  <div className="flex items-center justify-between gap-4">
                    <TechIcon name={skill.name} />
                    <span className="tech-category-chip">{skill.category}</span>
                  </div>

                  <h3 className="mt-5 font-heading text-2xl text-white">
                    {skill.name}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[color:var(--muted)]">
                    {skill.category}
                  </p>
                </article>
              ))}
            </div>
          </Section>

          <Section
            id="experiencia"
            eyebrow={experienceSection.eyebrow}
            title={experienceSection.title}
            description={experienceSection.description}
          >
            <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
              <article className="timeline-card panel p-8 md:p-10">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="status-badge">{experience.period}</span>
                  <span className="repo-name-chip">{experience.company}</span>
                </div>

                <h3 className="mt-5 font-heading text-3xl leading-tight text-white">
                  {experience.company} — {experience.role}
                </h3>
                <p className="mt-5 max-w-3xl text-base leading-8 text-[color:var(--muted)]">
                  {experience.summary}
                </p>

                <div className="mt-8 grid gap-3">
                  {experience.responsibilities.map((item) => (
                    <div key={item} className="timeline-point rounded-[22px] border border-white/10 bg-white/[0.04] px-5 py-4 text-sm leading-7 text-slate-100/90">
                      {item}
                    </div>
                  ))}
                </div>
              </article>

              <div className="grid gap-4">
                {experience.notes.map((item) => (
                  <article key={item.title} className="glass-card p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-200/80">
                      {item.title}
                    </p>
                    <p className="mt-4 text-sm leading-7 text-slate-100/90">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </Section>

          <Section
            id="projetos"
            eyebrow={projectsSection.eyebrow}
            title={projectsSection.title}
            description={projectsSection.description}
          >
            {githubState.status === 'ready' && githubState.noticeMessage ? (
              <article className="glass-card mb-6 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-200/80">
                  GitHub em contingência
                </p>
                <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
                  {githubState.noticeMessage}
                </p>
              </article>
            ) : null}

            {githubState.status === 'loading' ? (
              <div className="grid gap-6 xl:grid-cols-2">
                {loadingCards.map((card) => (
                  <LoadingCard key={`featured-loading-${card}`} featured />
                ))}
              </div>
            ) : null}

            {githubState.status === 'error' ? (
              <article className="empty-state panel p-8 md:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-200/80">
                  {githubSection.errorTitle}
                </p>
                <p className="mt-4 max-w-2xl text-base leading-8 text-[color:var(--muted)]">
                  {githubSection.errorDescription}
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-100/80">
                  {githubState.errorMessage}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={githubProfileUrl}
                    rel="noreferrer"
                    target="_blank"
                    className="button-primary"
                  >
                    Ver perfil no GitHub
                  </a>
                </div>
              </article>
            ) : null}

            {githubState.status === 'ready' ? (
              <div className="grid gap-6 xl:grid-cols-2">
                {featuredRepos.map((repo) => (
                  <GitHubRepoCard
                    key={`featured-${repo.id}`}
                    repo={repo}
                    variant="featured"
                  />
                ))}
              </div>
            ) : null}
          </Section>

          <Section
            id="github"
            eyebrow={githubSection.eyebrow}
            title={githubSection.title}
            description={githubSection.description}
          >
            {githubState.status === 'ready' && githubState.noticeMessage ? (
              <article className="glass-card mb-6 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-200/80">
                  Modo de contingência
                </p>
                <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
                  {githubState.noticeMessage}
                </p>
              </article>
            ) : null}

            {githubState.status === 'loading' ? (
              <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
                <div className="grid gap-4 sm:grid-cols-2">
                  <LoadingStatCard />
                  <LoadingStatCard />
                  <LoadingStatCard />
                  <LoadingStatCard />
                  <article className="panel animate-pulse p-6 sm:col-span-2">
                    <div className="h-5 w-44 rounded-full bg-white/10" />
                    <div className="mt-6 h-32 rounded-[24px] bg-white/[0.08]" />
                  </article>
                </div>

                <div className="grid gap-6">
                  <article className="panel animate-pulse p-6">
                    <div className="h-5 w-36 rounded-full bg-white/10" />
                    <div className="mt-6 h-40 rounded-[24px] bg-white/[0.08]" />
                  </article>
                  <article className="panel animate-pulse p-6">
                    <div className="h-5 w-36 rounded-full bg-white/10" />
                    <div className="mt-6 h-24 rounded-[24px] bg-white/[0.08]" />
                  </article>
                </div>
              </div>
            ) : null}

            {githubState.status === 'error' ? (
              <article className="empty-state panel p-8 md:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-200/80">
                  {githubSection.errorTitle}
                </p>
                <p className="mt-4 max-w-2xl text-base leading-8 text-[color:var(--muted)]">
                  {githubSection.errorDescription}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={githubProfileUrl}
                    rel="noreferrer"
                    target="_blank"
                    className="button-primary"
                  >
                    Abrir GitHub
                  </a>
                </div>
              </article>
            ) : null}

            {githubState.status === 'ready' && githubState.stats ? (
              <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
                <div className="grid gap-4 sm:grid-cols-2">
                  <article className="panel p-6 sm:col-span-2">
                    <div className="flex items-center gap-4">
                      <img
                        src={githubState.stats.avatarUrl}
                        alt="Avatar do GitHub de Mateus"
                        className="h-16 w-16 rounded-2xl border border-white/10 object-cover"
                      />

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200/80">
                          Perfil conectado
                        </p>
                        <p className="mt-2 font-heading text-2xl text-white">
                          {githubState.stats.profileName}
                        </p>
                        <a
                          href={githubState.stats.profileUrl}
                          rel="noreferrer"
                          target="_blank"
                          className="mt-2 inline-flex text-sm text-[color:var(--muted)] transition duration-200 hover:text-white"
                        >
                          {githubProfileUrl.replace('https://', '')}
                        </a>
                      </div>
                    </div>
                  </article>

                  <article className="stat-card panel p-6">
                    <p className="stat-label">Repositórios</p>
                    <p className="stat-value">{githubState.stats.publicRepoCount}</p>
                    <p className="stat-caption">Total público disponível no perfil</p>
                  </article>

                  <article className="stat-card panel p-6">
                    <p className="stat-label">Estrelas</p>
                    <p className="stat-value">{githubState.stats.totalStars}</p>
                    <p className="stat-caption">Soma dos repositórios carregados</p>
                  </article>

                  <article className="stat-card panel p-6">
                    <p className="stat-label">Seguidores</p>
                    <p className="stat-value">{githubState.stats.followers}</p>
                    <p className="stat-caption">Visibilidade atual do perfil</p>
                  </article>

                  <article className="stat-card panel p-6">
                    <p className="stat-label">Última atualização</p>
                    <p className="stat-value stat-value-sm">{githubState.stats.lastUpdatedLabel}</p>
                    <p className="stat-caption">Informação retornada pela API</p>
                  </article>

                  <article className="panel p-6 sm:col-span-2">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200/80">
                          Linguagens mais usadas
                        </p>
                        <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
                          Distribuição calculada a partir dos bytes de código retornados pela API de linguagens do GitHub.
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 space-y-4">
                      {githubState.stats.topLanguages.map((language) => (
                        <div key={language.name}>
                          <div className="flex items-center justify-between gap-4 text-sm text-slate-100/90">
                            <span>{language.name}</span>
                            <span>{language.share}%</span>
                          </div>
                          <div className="language-bar-track mt-2">
                            <div
                              className="language-bar-fill"
                              style={{ width: `${language.share}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </article>
                </div>

                <div className="grid gap-6">
                  <article className="panel p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-200/80">
                      Atividade recente
                    </p>
                    <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
                      Eventos públicos mais recentes do perfil, usados como sinal de ritmo de desenvolvimento.
                    </p>

                    <div className="mt-6 space-y-4">
                      {githubState.stats.recentActivity.map((event) => (
                        <div key={event.id} className="activity-item">
                          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                              <p className="text-sm font-semibold text-white">
                                {event.title}
                              </p>
                              <p className="mt-1 text-sm text-cyan-100/80">
                                {event.repoName}
                              </p>
                              <p className="mt-2 text-sm leading-7 text-[color:var(--muted)]">
                                {event.detail}
                              </p>
                            </div>

                            <span className="metric-chip shrink-0">
                              {event.createdAtLabel}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </article>

                  <article className="panel p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200/80">
                      Grafo de atividade
                    </p>
                    <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
                      Mapa dos últimos 84 dias com base em eventos públicos do GitHub. Quanto mais intenso o bloco, maior a atividade registrada.
                    </p>

                    <div className="mt-6">
                      <ActivityHeatmap days={githubState.stats.weeklyActivity} />
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-[color:var(--muted)]">
                      <span>Menor atividade</span>
                      <span className="heatmap-legend heatmap-cell-level-0" />
                      <span className="heatmap-legend heatmap-cell-level-1" />
                      <span className="heatmap-legend heatmap-cell-level-2" />
                      <span className="heatmap-legend heatmap-cell-level-3" />
                      <span className="heatmap-legend heatmap-cell-level-4" />
                      <span>Maior atividade</span>
                    </div>
                  </article>
                </div>
              </div>
            ) : null}
          </Section>

          <Section
            id="metodo"
            eyebrow={engineeringSection.eyebrow}
            title={engineeringSection.title}
            description={engineeringSection.description}
          >
            <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
              <div className="grid gap-4">
                {engineeringApproach.map((item, index) => (
                  <article key={item} className="glass-card p-5">
                    <div className="flex items-start gap-4">
                      <span className="step-index">{String(index + 1).padStart(2, '0')}</span>
                      <p className="text-sm leading-7 text-slate-100/90">{item}</p>
                    </div>
                  </article>
                ))}
              </div>

              <article className="architecture-shell panel p-8">
                <div className="architecture-line" />

                <div className="space-y-4">
                  {architectureLayers.map((layer) => (
                    <div key={layer.title} className="architecture-layer-card">
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200/80">
                        {layer.title}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-slate-100/90">
                        {layer.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {architectureSideNodes.map((node) => (
                    <div key={node} className="architecture-node">
                      {node}
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </Section>

          <Section
            id="estudos"
            eyebrow={learningSection.eyebrow}
            title={learningSection.title}
            description={learningSection.description}
          >
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {learningTopics.map((topic) => (
                <article key={topic.title} className="learning-card glass-card p-6">
                  <span className="status-badge">Em estudo</span>
                  <h3 className="mt-5 font-heading text-2xl text-white">
                    {topic.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-slate-100/90">
                    {topic.description}
                  </p>
                </article>
              ))}
            </div>
          </Section>

          <Section
            id="contato"
            eyebrow={contactSection.eyebrow}
            title={contactSection.title}
            description={contactSection.description}
          >
            <article className="panel overflow-hidden p-8 md:p-10">
              <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200/80">
                    Canal principal
                  </p>
                  <p className="mt-4 font-heading text-3xl leading-tight text-white sm:text-4xl">
                    {contactSection.email}
                  </p>
                  <p className="mt-5 max-w-2xl text-base leading-8 text-[color:var(--muted)]">
                    Estou aberto a conversar sobre oportunidades em backend, APIs, integração entre sistemas e projetos onde engenharia clara faça diferença.
                  </p>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <a href={contactSection.mailto} className="button-primary">
                      Enviar email
                    </a>
                    <a
                      href={contactSection.linkedIn}
                      rel="noreferrer"
                      target="_blank"
                      className="button-secondary"
                    >
                      LinkedIn
                    </a>
                    <button type="button" onClick={handleCopyEmail} className="button-secondary">
                      {emailCopied ? 'Email copiado' : 'Copiar email'}
                    </button>
                  </div>
                </div>

                <div className="grid gap-4">
                  <div className="glass-card p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-200/80">
                      E-mail
                    </p>
                    <p className="mt-3 text-sm leading-7 text-slate-100/90">
                      {contactSection.email}
                    </p>
                  </div>

                  <div className="glass-card p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-200/80">
                      LinkedIn
                    </p>
                    <a
                      href={contactSection.linkedIn}
                      rel="noreferrer"
                      target="_blank"
                      className="mt-3 inline-flex text-sm leading-7 text-slate-100/90 transition duration-200 hover:text-cyan-200"
                    >
                      mateus-de-lima-lins-prestes
                    </a>
                  </div>

                  <div className="glass-card p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-200/80">
                      Perfil técnico
                    </p>
                    <p className="mt-3 text-sm leading-7 text-slate-100/90">
                      Foco em APIs, backend orientado a domínio, integração entre sistemas e evolução arquitetural.
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </Section>
        </main>

        <footer className="border-t border-white/10 bg-[rgba(4,10,18,0.72)]">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-medium tracking-[0.08em] text-slate-100/92">
                {footer.copyright}
              </p>
              <p className="mt-2 text-xs leading-7 text-[color:var(--muted)]">
                <span className="block">{footer.legalText}</span>
                <span className="block">
                  {footer.contactLabel}{' '}
                  <a
                    href={`mailto:${footer.email}`}
                    className="footer-link inline-flex"
                  >
                    {footer.email}
                  </a>
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {footer.links.map((link) => {
                const external = link.href.startsWith('http')

                return (
                  <a
                    key={link.href}
                    href={link.href}
                    rel={external ? 'noreferrer' : undefined}
                    target={external ? '_blank' : undefined}
                    className="footer-link"
                  >
                    {link.label}
                  </a>
                )
              })}
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default App
