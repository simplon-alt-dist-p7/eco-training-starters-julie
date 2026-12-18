import type {
  NotificationItem,
  NotificationsPayload
} from '../types/notification.types';

const NOTIFICATION_LABELS = [
  'Une session live a ete replanifiee',
  'Un commentaire a ete ajoute sur votre parcours',
  'La synthese hebdomadaire est disponible',
  'Un nouveau support a ete publie',
  'Une validation reste en attente',
  'Le kit de coordination a ete mis a jour'
];

const NOTIFICATION_CONTEXTS = [
  'A revoir avant le prochain point d equipe.',
  'Partage recommande avec les referents concernes.',
  'Un complement de lecture est disponible dans la bibliotheque.',
  'Le contenu associe peut etre ouvert directement depuis le hub.'
];

export function decorateNotifications(
  payload: NotificationsPayload
): NotificationItem[] {
  return payload.items.map((item, index) => ({
    ...item,
    title:
      NOTIFICATION_LABELS[
        index % NOTIFICATION_LABELS.length
      ],
    context:
      NOTIFICATION_CONTEXTS[
        index % NOTIFICATION_CONTEXTS.length
      ]
  }));
}
