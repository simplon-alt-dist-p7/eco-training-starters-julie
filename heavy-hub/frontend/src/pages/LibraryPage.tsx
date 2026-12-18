// Déplace la bibliothèque et utilise getLibrary() dans hubService.ts, puis decorateContent() pour transformer les données reçues.

import { useMemo, useState } from 'react';
import type { DisplayContentItem } from '../types/content.types';
import ContentCard from '../components/ContentCard';

type LibraryPageProps = {
  items: DisplayContentItem[];
};

function LibraryPage({ items }: LibraryPageProps) {
  const [formatFilter, setFormatFilter] = useState('');
  const [levelFilter, setLevelFilter] = useState('');

  const formats = useMemo(
    () => Array.from(new Set(items.map((item) => item.format))),
    [items],
  );

  const levels = useMemo(
    () => Array.from(new Set(items.map((item) => item.level))),
    [items],
  );

  const visible = useMemo(() => {
    return items.filter((item) => {
      if (formatFilter && item.format !== formatFilter) {
        return false;
      }

      if (levelFilter && item.level !== levelFilter) {
        return false;
      }

      return true;
    });
  }, [items, formatFilter, levelFilter]);

  return (
    <section className="hub-library-layout">
      <aside className="hub-filter-panel">
        <p className="hub-eyebrow">Bibliothèque</p>
        <h1>Ressources disponibles</h1>
        <p>
          Filtrez les contenus par format ou niveau pour retrouver plus vite
          le bon support.
        </p>

        <div className="hub-filter-block">
          <strong>Formats</strong>

          <div className="hub-filter-chips">
            <button
              type="button"
              className={formatFilter === '' ? 'active' : ''}
              aria-pressed={formatFilter === ''}
              onClick={() => setFormatFilter('')}
            >
              Tous
            </button>

            {formats.map((format) => (
              <button
                key={format}
                type="button"
                className={formatFilter === format ? 'active' : ''}
                aria-pressed={formatFilter === format}
                onClick={() => setFormatFilter(format)}
              >
                {format}
              </button>
            ))}
          </div>
        </div>

        <div className="hub-filter-block">
          <strong>Niveaux</strong>

          <div className="hub-filter-chips">
            <button
              type="button"
              className={levelFilter === '' ? 'active' : ''}
              aria-pressed={levelFilter === ''}
              onClick={() => setLevelFilter('')}
            >
              Tous
            </button>

            {levels.map((level) => (
              <button
                key={level}
                type="button"
                className={levelFilter === level ? 'active' : ''}
                aria-pressed={levelFilter === level}
                onClick={() => setLevelFilter(level)}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </aside>

      <div className="hub-library-grid">
        {visible.length > 0 ? (
          visible.map((item) => (
            <ContentCard key={item.id} item={item} />
          ))
        ) : (
          <p role="status">
            Aucun contenu ne correspond aux filtres sélectionnés.
          </p>
        )}
      </div>
    </section>
  );
}

export default LibraryPage;
