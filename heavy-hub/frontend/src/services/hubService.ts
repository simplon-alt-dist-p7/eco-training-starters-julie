// Couche intermédiaire entre l'application React et apiClient.ts. 
// Il utilisera la fonction fetchJson créée.


import { fetchJson } from './apiClient';

import type {
  RawContentItem,
  RawContentDetail
} from '../types/content.types';

import type {
  HomePayload,
  DashboardPayload,
  ProfilePayload
} from '../types/api.types';

import type { NotificationsPayload } from '../types/notification.types';

export function getHome() {
  return fetchJson<HomePayload>('/api/home');
}

export function getLibrary() {
  return fetchJson<RawContentItem[]>('/api/library');
}

export function getDashboard() {
  return fetchJson<DashboardPayload>('/api/dashboard');
}

export function getNotifications() {
  return fetchJson<NotificationsPayload>('/api/notifications');
}

export function getProfile() {
  return fetchJson<ProfilePayload>('/api/profile');
}

export function getContentDetail(id: string) {
  return fetchJson<RawContentDetail>(
    `/api/content/${encodeURIComponent(id)}`
  );
}
