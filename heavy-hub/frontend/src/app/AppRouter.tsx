import { Route, Routes } from 'react-router-dom';

import type {
  DashboardPayload,
  HomePayload,
  ProfilePayload
} from '../types/api.types';
import type { DisplayContentItem } from '../types/content.types';
import type { NotificationItem } from '../types/notification.types';

import HomePage from '../pages/HomePage';
import LibraryPage from '../pages/LibraryPage';
import ContentPage from '../pages/ContentPage';
import DashboardPage from '../pages/DashboardPage';
import NotificationsPage from '../pages/NotificationsPage';
import ProfilePage from '../pages/ProfilePage';

type AppRouterProps = {
  home: HomePayload;
  featuredItems: DisplayContentItem[];
  library: DisplayContentItem[];
  dashboard: DashboardPayload;
  focusItems: DisplayContentItem[];
  notifications: NotificationItem[];
  profile: ProfilePayload;
  onRefreshNotifications: () => Promise<void>;
};

export default function AppRouter({
  home,
  featuredItems,
  library,
  dashboard,
  focusItems,
  notifications,
  profile,
  onRefreshNotifications
}: AppRouterProps) {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <HomePage
            home={home}
            featuredItems={featuredItems}
            dashboard={dashboard}
            notifications={notifications}
          />
        }
      />
      <Route path="/library" element={<LibraryPage items={library} />} />
      <Route path="/content/:id" element={<ContentPage items={library} />} />
      <Route
        path="/dashboard"
        element={
          <DashboardPage
            dashboard={dashboard}
            focusItems={focusItems}
            profile={profile}
          />
        }
      />
      <Route
        path="/notifications"
        element={
          <NotificationsPage
            notifications={notifications}
            refresh={onRefreshNotifications}
          />
        }
      />
      <Route
        path="/profile"
        element={<ProfilePage profile={profile} items={library} />}
      />
    </Routes>
  );
}
