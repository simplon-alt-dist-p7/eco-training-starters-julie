import { useCallback, useEffect, useMemo, useState } from 'react';

import type {
  DashboardPayload,
  HomePayload,
  ProfilePayload
} from '../types/api.types';
import type { DisplayContentItem, RawContentItem } from '../types/content.types';
import type { NotificationItem } from '../types/notification.types';

import {
  getDashboard,
  getHome,
  getLibrary,
  getNotifications,
  getProfile
} from '../services/hubService';
import { decorateNotifications } from '../utils/notificationMappers';
import { decorateContent } from '../utils/contentMappers';

import PortalHeader from '../components/PortalHeader';
import AppRouter from './AppRouter';

type HubSnapshot = {
  homePayload: HomePayload;
  libraryPayload: RawContentItem[];
  dashboardPayload: DashboardPayload;
  notificationsPayload: Awaited<ReturnType<typeof getNotifications>>;
  profilePayload: ProfilePayload;
};

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') {
    return 'light';
  }

  try {
    return window.localStorage.getItem('hub-theme') === 'dark'
      ? 'dark'
      : 'light';
  } catch {
    return 'light';
  }
}

function HubApp() {
  const [home, setHome] = useState<HomePayload | null>(null);
  const [library, setLibrary] = useState<DisplayContentItem[]>([]);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [profile, setProfile] = useState<ProfilePayload | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);

  useEffect(() => {
    let cancelled = false;

    async function loadPortal() {
      try {
        const [
          homePayload,
          libraryPayload,
          dashboardPayload,
          notificationsPayload,
          profilePayload
        ] = await Promise.all([
          getHome(),
          getLibrary(),
          getDashboard(),
          getNotifications(),
          getProfile()
        ]);

        if (cancelled) {
          return;
        }

        setHome(homePayload);
        setLibrary(libraryPayload.map(decorateContent));
        setDashboard(dashboardPayload);
        setNotifications(decorateNotifications(notificationsPayload));
        setProfile(profilePayload);
        setError(null);
        setIsLoading(false);

        try {
          const snapshot: HubSnapshot = {
            homePayload,
            libraryPayload,
            dashboardPayload,
            notificationsPayload,
            profilePayload
          };
          window.localStorage.setItem('hub-snapshot', JSON.stringify(snapshot));
        } catch (storageError) {
          console.error('Erreur de sauvegarde du portail', storageError);
        }
      } catch (loadError) {
        console.error('Erreur de chargement du portail', loadError);

        if (!cancelled) {
          setError('Impossible de charger votre portail.');
          setIsLoading(false);
        }
      }
    }

    void loadPortal();

    return () => {
      cancelled = true;
    };
  }, []);

  const refreshNotifications = useCallback(async () => {
    try {
      const payload = await getNotifications();
      setNotifications(decorateNotifications(payload));
    } catch (refreshError) {
      console.error('Erreur de chargement des notifications', refreshError);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);

    try {
      window.localStorage.setItem('hub-theme', theme);
    } catch {
      // Le stockage peut être indisponible dans certains contextes.
    }
  }, [theme]);

  const focusItems = useMemo(
    () => dashboard?.focus.map(decorateContent) ?? [],
    [dashboard]
  );
  const featuredItems = useMemo(
    () => home?.featured.map(decorateContent) ?? [],
    [home]
  );

  if (error) {
    return (
      <main className="hub-loading-shell">
        <p role="alert">{error}</p>
      </main>
    );
  }

  if (isLoading || !home || !dashboard || !profile) {
    return (
      <main className="hub-loading-shell">
        <p>Chargement de votre portail...</p>
      </main>
    );
  }

  return (
    <div className="hub-app">
      <PortalHeader
        unreadCount={notifications.filter((item) => !item.read).length}
        theme={theme}
        // toggle du darkmode, on inverse le theme actuel et on le persiste dans le localStorage
        onToggleTheme={() => {
          setTheme((currentTheme) =>
            currentTheme === 'dark' ? 'light' : 'dark'
          );
        }}
      />
      <main className="hub-main">
        <AppRouter
          home={home}
          featuredItems={featuredItems}
          library={library}
          dashboard={dashboard}
          focusItems={focusItems}
          notifications={notifications}
          profile={profile}
          onRefreshNotifications={refreshNotifications}
        />
      </main>
    </div>
  );
}

export default HubApp;
