import { useEffect } from 'react';
import type { NotificationItem } from '../types/notification.types';

type NotificationsPageProps = {
  notifications: NotificationItem[];
  refresh: () => Promise<void>;
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(value));
}

export default function NotificationsPage({
  notifications,
  refresh
}: NotificationsPageProps) {
  useEffect(() => {
    const timerId = window.setInterval(() => {
      void refresh();
    }, 7000);

    return () => window.clearInterval(timerId);
  }, [refresh]);

  const unread = notifications.filter((item) => !item.read).length;
  const priority = notifications.filter((item) => item.level === 'high').length;

  return (
    <div className="hub-stack">
      <section className="hub-summary-grid">
        <article className="hub-summary-card">
          <span>Messages non lus</span>
          <strong>{unread}</strong>
        </article>
        <article className="hub-summary-card">
          <span>Priorites hautes</span>
          <strong>{priority}</strong>
        </article>
        <article className="hub-summary-card">
          <span>Total</span>
          <strong>{notifications.length}</strong>
        </article>
      </section>

      <section className="hub-panel">
        <div className="hub-panel-header">
          <div>
            <p className="hub-eyebrow">Messages</p>
            <h2>Fil d activite</h2>
          </div>
        </div>
        <div className="hub-notification-list">
          {notifications.map((item) => (
            <article
              key={item.id}
              className={
                item.read
                  ? 'hub-notification-card read'
                  : 'hub-notification-card'
              }
            >
              <div className="hub-card-header">
                <strong>{item.title}</strong>
                <span>{item.level}</span>
              </div>
              <p>{item.context}</p>
              <small>{formatDate(item.createdAt)}</small>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
