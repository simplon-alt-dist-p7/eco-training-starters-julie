// le rendu de la page d'accueil dans ce fichier. Vous pourrez y gérer le chargement des données et afficher les cartes avec ContentCard.


import type { DashboardPayload, HomePayload } from '../types/api.types';
import type { DisplayContentItem } from '../types/content.types';
import type { NotificationItem } from '../types/notification.types';
import ContentCard from '../components/ContentCard';

type HomePageProps = {
  home: HomePayload;
  featuredItems: DisplayContentItem[];
  dashboard: DashboardPayload;
  notifications: NotificationItem[];
};

function HomePage({
  home,
  featuredItems,
  dashboard,
  notifications
}: HomePageProps) {
  const unread = notifications.filter((item) => !item.read).slice(0, 3);
  const firstItem = featuredItems[0];
  const averageProgress =
    firstItem && firstItem.modules.length > 0
      ? Math.round(
          firstItem.modules.reduce(
            (total, module) => total + module.progress,
            0
          ) / firstItem.modules.length
        )
      : 0;

  return (
    <div className="hub-stack">
      <section className="hub-hero">
        <div className="hub-hero-copy">
          <p className="hub-eyebrow">Accueil connecte</p>
          <h1>{home.title}</h1>
          <p>{home.subtitle}</p>
          <div className="hub-chip-row">
            <span>{dashboard.enrolled} contenus</span>
            <span>{dashboard.completed} parcours finalises</span>
            <span>{dashboard.pendingActions} actions a traiter</span>
          </div>
        </div>
        <aside className="hub-focus-panel">
          <div className="hub-panel-header">
            <p className="hub-eyebrow">A suivre</p>
            <h2>Points de vigilance</h2>
          </div>
          <div className="hub-message-list">
            {unread.map((item) => (
              <article key={item.id} className="hub-message-card">
                <strong>{item.title}</strong>
                <p>{item.context}</p>
                <small>
                  {new Intl.DateTimeFormat('fr-FR', {
                    day: '2-digit',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit'
                  }).format(new Date(item.createdAt))}
                </small>
              </article>
            ))}
          </div>
        </aside>
      </section>

      <section className="hub-summary-grid">
        <article className="hub-summary-card">
          <span>Serie en cours</span>
          <strong>{dashboard.streak} jours</strong>
        </article>
        <article className="hub-summary-card">
          <span>Progression moyenne</span>
          <strong>{averageProgress}%</strong>
        </article>
        <article className="hub-summary-card">
          <span>Messages en attente</span>
          <strong>{notifications.filter((item) => !item.read).length}</strong>
        </article>
      </section>

      <section className="hub-section">
        <div className="hub-panel-header">
          <div>
            <p className="hub-eyebrow">Selection</p>
            <h2>Ressources mises en avant</h2>
          </div>
        </div>

        <div className="hub-card-grid">
          {featuredItems.map((item) => (
            <ContentCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomePage;
