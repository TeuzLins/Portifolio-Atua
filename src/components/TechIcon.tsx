import type { ReactElement } from 'react'
import {
  siDocker,
  siDotnet,
  siExpress,
  siGit,
  siJson,
  siJsonwebtokens,
  siLinux,
  siNodedotjs,
  siOpenapiinitiative,
  siOpenjdk,
  siPostgresql,
  siPostman,
  siSpringboot,
  siTypescript,
  type SimpleIcon,
} from 'simple-icons'

type TechIconProps = {
  name: string
}

type IconDefinition =
  | {
      type: 'simple'
      icon: SimpleIcon
      color?: string
    }
  | {
      type: 'custom'
      render: () => ReactElement
    }

const techIcons: Record<string, IconDefinition> = {
  Java: {
    type: 'simple',
    icon: siOpenjdk,
    color: '#f1f5f9',
  },
  'Spring Boot': {
    type: 'simple',
    icon: siSpringboot,
  },
  TypeScript: {
    type: 'simple',
    icon: siTypescript,
  },
  'Node.js': {
    type: 'simple',
    icon: siNodedotjs,
  },
  Express: {
    type: 'simple',
    icon: siExpress,
    color: '#e2e8f0',
  },
  'C#': {
    type: 'simple',
    icon: siDotnet,
  },
  'ASP.NET Core': {
    type: 'simple',
    icon: siDotnet,
  },
  SQL: {
    type: 'custom',
    render: () => (
      <svg
        aria-hidden="true"
        className="skill-logo"
        viewBox="0 0 24 24"
      >
        <ellipse cx="12" cy="6.25" rx="6.2" ry="2.9" fill="#F59E0B" />
        <path
          d="M5.8 6.2v5.25C5.8 13.07 8.57 14.3 12 14.3s6.2-1.23 6.2-2.85V6.2"
          fill="none"
          stroke="#FCD34D"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M5.8 11.1v5.15C5.8 17.87 8.57 19.1 12 19.1s6.2-1.23 6.2-2.85V11.1"
          fill="none"
          stroke="#FBBF24"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <ellipse
          cx="12"
          cy="6.25"
          rx="6.2"
          ry="2.9"
          fill="none"
          stroke="#FDE68A"
          strokeWidth="1.4"
        />
      </svg>
    ),
  },
  PostgreSQL: {
    type: 'simple',
    icon: siPostgresql,
  },
  'APIs REST': {
    type: 'simple',
    icon: siOpenapiinitiative,
  },
  JSON: {
    type: 'simple',
    icon: siJson,
    color: '#e2e8f0',
  },
  JWT: {
    type: 'simple',
    icon: siJsonwebtokens,
    color: '#f8fafc',
  },
  Git: {
    type: 'simple',
    icon: siGit,
  },
  Docker: {
    type: 'simple',
    icon: siDocker,
  },
  Postman: {
    type: 'simple',
    icon: siPostman,
  },
  Linux: {
    type: 'simple',
    icon: siLinux,
  },
}

function renderSimpleIcon(icon: SimpleIcon, color?: string) {
  return (
    <svg
      aria-hidden="true"
      className="skill-logo"
      viewBox="0 0 24 24"
    >
      <path d={icon.path} fill={color ?? `#${icon.hex}`} />
    </svg>
  )
}

export function TechIcon({ name }: TechIconProps) {
  const definition = techIcons[name]

  if (!definition) {
    return <span className="skill-icon" aria-hidden="true" />
  }

  return (
    <span className="skill-icon" aria-hidden="true">
      {definition.type === 'simple'
        ? renderSimpleIcon(definition.icon, definition.color)
        : definition.render()}
    </span>
  )
}
