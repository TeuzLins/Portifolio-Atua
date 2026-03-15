import type { GitHubActivityDay } from '../github'

type ActivityHeatmapProps = {
  days: GitHubActivityDay[]
}

export function ActivityHeatmap({ days }: ActivityHeatmapProps) {
  return (
    <div className="heatmap-grid" aria-label="Grafo de atividade recente do GitHub">
      {days.map((day) => (
        <div
          key={day.date}
          className={`heatmap-cell heatmap-cell-level-${day.level}`}
          title={`${day.label}: ${day.count} atividade${day.count === 1 ? '' : 's'}`}
        />
      ))}
    </div>
  )
}
