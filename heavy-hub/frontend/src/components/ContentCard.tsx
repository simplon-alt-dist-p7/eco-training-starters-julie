// La carte de contenu commune à la page d'accueil et à la bibliothèque. Elle recevra un objet DisplayContentItem via ses props, plutôt que d'effectuer elle-même un appel API.


import { Link } from 'react-router-dom';

import type { DisplayContentItem } from '../types/content.types';

type ContentCardProps = {
  item: DisplayContentItem;
  compact?: boolean;
};

function formatDuration(value: number): string {
  return `${value} min`;
}

function averageProgress(item: DisplayContentItem): number {
  if (item.modules.length === 0) {
    return 0;
  }

  const totalProgress = item.modules.reduce(
    (total, module) => total + module.progress,
    0
  );

  return Math.round(totalProgress / item.modules.length);
}

export default function ContentCard({
  item,
  compact = false,
}: ContentCardProps) {
  return (
    <article
      className={
        compact
          ? 'hub-content-card compact'
          : 'hub-content-card'
      }
    >
      <img src={item.heroAsset} alt={item.title} />

      <div className="hub-card-copy">
        <div className="hub-meta-row">
          <span>{item.track}</span>
          <span>{item.level}</span>
          <span>{formatDuration(item.duration)}</span>
        </div>

        <h3>{item.title}</h3>
        <p>{item.teaser}</p>

        <div className="hub-card-footer">
          <strong>{averageProgress(item)}%</strong>

          <Link to={`/content/${encodeURIComponent(item.id)}`}>
            Ouvrir
          </Link>
        </div>
      </div>
    </article>
  );
}
