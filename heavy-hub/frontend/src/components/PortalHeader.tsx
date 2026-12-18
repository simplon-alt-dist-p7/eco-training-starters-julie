// En-tête commun : logo, navigation, thème et éventuel compteur de notifications.


import { NavLink } from 'react-router-dom';

type PortalHeaderProps = {
  unreadCount: number;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
};

export default function PortalHeader({
  unreadCount,
  theme,
  onToggleTheme,
}: PortalHeaderProps) {
  return (
    <header className="hub-header">
      <div className="hub-branding">
        <span className="hub-eyebrow">Portail membre</span>

        <div>
          <strong>Connexions</strong>
          <p>
            Bibliothèque, suivi et coordination des parcours
            dans un seul espace de travail.
          </p>
        </div>
      </div>

      <div className="hub-header-side">
        <nav className="hub-nav" aria-label="Navigation principale">
          <NavLink to="/" end>
            Accueil
          </NavLink>

          <NavLink to="/library">
            Bibliothèque
          </NavLink>

          <NavLink to="/dashboard">
            Suivi
          </NavLink>

          <NavLink to="/notifications">
            Messages
          </NavLink>

          <NavLink to="/profile">
            Profil
          </NavLink>
        </nav>

        <span className="hub-header-chip">
          {unreadCount} non lu(s)
        </span>

        {/* Boutton toggle du darkmode */}
        <button
          type="button"
          className="hub-theme-toggle"
          onClick={onToggleTheme}
          aria-label="Basculer le thème"
          title={
            theme === 'dark'
              ? 'Passer en mode clair'
              : 'Passer en mode sombre'
          }
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
}
