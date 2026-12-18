import type { ProfilePayload } from '../types/api.types';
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

type ProfilePageProps = {
  profile: ProfilePayload;
  items: DisplayContentItem[];
};

export default function ProfilePage({ profile, items }: ProfilePageProps) {
  return (
    <div className="hub-stack">
      <section className="hub-profile-layout">
        <article className="hub-panel hub-profile-hero">
          <img src={profile.avatar} alt={profile.name} />
          <div>
            <p className="hub-eyebrow">Profil</p>
            <h1>{profile.name}</h1>
            <p>
              {profile.role} · {profile.location}
            </p>
            <div className="hub-badge-row">
              {profile.badges.map((badge) => (
                <span key={badge}>{badge}</span>
              ))}
            </div>
          </div>
        </article>

        <article className="hub-panel">
          <div className="hub-panel-header">
            <div>
              <p className="hub-eyebrow">Historique recent</p>
              <h2>Dernieres actions</h2>
            </div>
          </div>
          <div className="hub-activity-list">
            {(
              profile.recentHistory.length > 0
                ? profile.recentHistory
                : PROFILE_HISTORY
            )
              .slice(0, 6)
              .map((entry, index) => (
                <div key={entry + index} className="hub-activity-row">
                  <strong>{PROFILE_HISTORY[index] ?? entry}</strong>
                  <small>Conserve dans votre espace personnel</small>
                </div>
              ))}
          </div>
        </article>
      </section>

      <section className="hub-section">
        <div className="hub-panel-header">
          <div>
            <p className="hub-eyebrow">Pour vous</p>
            <h2>Ressources recommandees</h2>
          </div>
        </div>
        <div className="hub-card-grid compact-grid">
          {items.slice(0, 4).map((item) => (
            <ContentCard key={item.id} item={item} compact />
          ))}
        </div>
      </section>
    </div>
  );
}
