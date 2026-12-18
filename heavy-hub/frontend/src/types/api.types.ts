// Regroupe les types qui décrivent les données reçues de votre API : HomePayload, ProfilePayload et DashboardPayload.

import type { RawContentItem } from './content.types';

export type HomePayload = {
  title: string;
  subtitle: string;
  featured: RawContentItem[];
};

export type DashboardPayload = {
  enrolled: number;
  completed: number;
  streak: number;
  pendingActions: number;
  focus: RawContentItem[];
};

export type ProfilePayload = {
  name: string;
  role: string;
  location: string;
  avatar: string;
  badges: string[];
  recentHistory: string[];
};
