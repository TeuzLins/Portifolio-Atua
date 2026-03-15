import type { PortfolioRepo } from '../github'

type GitHubRepoCardProps = {
  repo: PortfolioRepo
  variant?: 'compact' | 'featured'
}

function GitHubIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M12 .5A12 12 0 0 0 8.2 23.9c.6.1.8-.3.8-.6v-2.3c-3.3.7-4-1.4-4-1.4-.6-1.3-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.2 1.9 1.2 1.1 1.9 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.6-1.3-5.6-6a4.7 4.7 0 0 1 1.2-3.2c-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.9.1 3.2a4.7 4.7 0 0 1 1.2 3.2c0 4.7-2.9 5.7-5.6 6 .4.4.8 1 .8 2.1v3.1c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
    </svg>
  )
}

function StarIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-3.5 w-3.5"
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path d="m10 1.6 2.6 5.3 5.9.9-4.2 4.1 1 5.8L10 15l-5.3 2.7 1-5.8L1.5 7.8l5.9-.9L10 1.6Z" />
    </svg>
  )
}

export function GitHubRepoCard({
  repo,
  variant = 'compact',
}: GitHubRepoCardProps) {
  const isFeatured = variant === 'featured'

  return (
    <article
      className={
        isFeatured
          ? 'github-card github-card-featured panel flex h-full flex-col p-6 md:p-7'
          : 'github-card panel flex h-full flex-col p-6'
      }
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="status-badge">
              {isFeatured ? 'Projeto principal' : repo.category}
            </span>
            <span className="repo-name-chip">{repo.name}</span>
          </div>

          <h3
            className={
              isFeatured
                ? 'font-heading text-[1.8rem] leading-tight text-white'
                : 'font-heading text-2xl leading-tight text-white'
            }
          >
            {repo.title}
          </h3>
        </div>

        <a
          aria-label={`Abrir ${repo.name} no GitHub`}
          className="icon-button"
          href={repo.htmlUrl}
          rel="noreferrer"
          target="_blank"
        >
          <GitHubIcon />
        </a>
      </div>

      <p className="mt-4 text-sm leading-7 text-[color:var(--muted)]">
        {repo.description}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {repo.techTags.map((tag) => (
          <span key={tag} className="stack-pill">
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto pt-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-3 text-xs text-slate-200/80">
            <span className="metric-chip">
              <StarIcon />
              {repo.stars}
            </span>
            <span className="metric-chip">{repo.updatedAtLabel}</span>
          </div>

          <a
            className={isFeatured ? 'button-primary' : 'button-secondary'}
            href={repo.htmlUrl}
            rel="noreferrer"
            target="_blank"
          >
            Ver no GitHub
          </a>
        </div>
      </div>
    </article>
  )
}
