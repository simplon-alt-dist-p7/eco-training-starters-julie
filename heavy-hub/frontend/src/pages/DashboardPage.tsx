import type { DashboardPayload, ProfilePayload } from '../types/api.types';
import type { DisplayContentItem } from '../types/content.types';
import ContentCard from '../components/ContentCard';

const PROFILE_HISTORY = [
  'Relu la synthese de lancement du cycle partenaires',
  'Partage le guide de moderation avec le pool animation',
  'Valide une mise a jour de la trame de suivi',
  'Consulte les messages de coordination terrain',
  'Repris le playbook de pilotage local',
  'Ajoute un commentaire sur la derniere capsule de restitution'
];

type DashboardPageProps = {
  dashboard: DashboardPayload;
  focusItems: DisplayContentItem[];
  profile: ProfilePayload;
};

export default function DashboardPage({
  dashboard,
  focusItems,
  profile
}: DashboardPageProps) {
  return (
    <div className="hub-stack">
      <section className="hub-summary-grid">
        <article className="hub-summary-card">
          <span>Parcours suivis</span>
          <strong>{dashboard.enrolled}</strong>
        </article>
        <article className="hub-summary-card">
          <span>Parcours completes</span>
          <strong>{dashboard.completed}</strong>
        </article>
        <article className="hub-summary-card">
          <span>Actions a traiter</span>
          <strong>{dashboard.pendingActions}</strong>
        </article>
      </section>

      <section className="hub-dashboard-grid">
        <article className="hub-panel">
          <div className="hub-panel-header">
            <div>
              <p className="hub-eyebrow">A reprendre</p>
              <h2>Focus de la semaine</h2>
            </div>
          </div>
          <div className="hub-card-grid compact-grid">
            {focusItems.map((item) => (
              <ContentCard key={item.id} item={item} compact />
            ))}
          </div>
        </article>

        <article className="hub-panel hub-profile-panel">
          <div className="hub-panel-header">
            <div>
              <p className="hub-eyebrow">Repere personnel</p>
              <h2>{profile.name}</h2>
            </div>
          </div>
          <p>
            {profile.role} · {profile.location}
          </p>
          <div className="hub-badge-row">
            {profile.badges.map((badge) => (
              <span key={badge}>{badge}</span>
            ))}
          </div>
          <div className="hub-activity-list">
            {PROFILE_HISTORY.map((entry) => (
              <div key={entry} className="hub-activity-row">
                <strong>{entry}</strong>
                <small>Tracee dans l historique personnel</small>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
