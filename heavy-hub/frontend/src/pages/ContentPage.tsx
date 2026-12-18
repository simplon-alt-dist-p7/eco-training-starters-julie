import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import type { DisplayContentDetail, DisplayContentItem, RawContentDetail } from '../types/content.types';
import ContentCard from '../components/ContentCard';
import { decorateDetail } from '../utils/contentMappers';
import { getContentDetail } from '../services/hubService';

function formatDuration(value: number) {
  return `${value} min`;
}

function ContentPage({ items }: { items: DisplayContentItem[] }) {
  const { id } = useParams();
  const [detail, setDetail] = useState<DisplayContentDetail | null>(null);

  useEffect(() => {
    if (!id) {
      return;
    }

    const contentId = id;
    let cancelled = false;
    setDetail(null);

    async function loadDetail() {
      try {
        const payload: RawContentDetail = await getContentDetail(contentId);

        if (!cancelled) {
          setDetail(decorateDetail(payload));
        }
      } catch (error) {
        console.error('Erreur de chargement du contenu', error);

        if (!cancelled) {
          setDetail(null);
        }
      }
    }

    void loadDetail();

    return () => {
      cancelled = true;
    };
  }, [id]);

  const fallback = items.find((item) => item.id === id) ?? items[0];
  const current = detail ?? (fallback ? { ...fallback, related: items.slice(0, 3) } : null);

  if (!current) {
    return <main className="hub-stack"><p>Contenu indisponible.</p></main>;
  }

  return (
    <div className="hub-stack">
      <section className="hub-detail-hero">
        <img src={current.heroAsset} alt={current.title} />
        <article className="hub-detail-card">
          <p className="hub-eyebrow">Detail du contenu</p>
          <h1>{current.title}</h1>
          <p>{current.body}</p>
          <div className="hub-chip-row">
            <span>{current.track}</span>
            <span>{current.format}</span>
            <span>{current.level}</span>
            <span>{formatDuration(current.duration)}</span>
          </div>
        </article>
      </section>

      <section className="hub-detail-grid">
        <article className="hub-panel">
          <div className="hub-panel-header">
            <div>
              <p className="hub-eyebrow">Progression</p>
              <h2>Modules du parcours</h2>
            </div>
          </div>
          <div className="hub-module-list">
            {current.modules.map((module) => (
              <div key={module.title} className="hub-module-row">
                <div>
                  <strong>{module.title}</strong>
                  <small>{module.attachmentCount} piece(s) associee(s)</small>
                </div>
                <div className="hub-progress-track">
                  <span style={{ width: module.progress + '%' }} />
                </div>
                <strong>{module.progress}%</strong>
              </div>
            ))}
          </div>
        </article>

        <aside className="hub-side-stack">
          <article className="hub-panel">
            <div className="hub-panel-header">
              <div>
                <p className="hub-eyebrow">Pieces jointes</p>
                <h2>Supports disponibles</h2>
              </div>
            </div>
            <div className="hub-attachment-list">
              {current.attachments.map((attachment) => (
                <div key={attachment.name + attachment.kind} className="hub-attachment-row">
                  <strong>{attachment.name}</strong>
                  <span>{attachment.kind}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="hub-panel">
            <div className="hub-panel-header">
              <div>
                <p className="hub-eyebrow">Associes</p>
                <h2>Ressources liees</h2>
              </div>
            </div>
            <div className="hub-related-list">
              {current.related.map((item) => (
                <ContentCard key={item.id} item={item} compact />
              ))}
            </div>
          </article>
        </aside>
      </section>
    </div>
  );
}

export default ContentPage;
