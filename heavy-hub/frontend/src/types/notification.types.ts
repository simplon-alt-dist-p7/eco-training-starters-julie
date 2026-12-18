export type RawNotification = {
  id: string;
  title: string;
  level: string;
  createdAt: string;
  read: boolean;
};

export type NotificationsPayload = {
  items: RawNotification[];
};

export type NotificationItem = RawNotification & {
  context: string;
};

