import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor
} from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';

import HubApp from './HubApp';
import {
  getDashboard,
  getHome,
  getLibrary,
  getNotifications,
  getProfile
} from '../services/hubService';

vi.mock('../services/hubService', () => ({
  getDashboard: vi.fn(),
  getHome: vi.fn(),
  getLibrary: vi.fn(),
  getNotifications: vi.fn(),
  getProfile: vi.fn()
}));

vi.mock('./AppRouter', () => ({
  default: () => <div />
}));

afterEach(cleanup);

describe('HubApp dark mode', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute('data-theme');

    vi.mocked(getHome).mockResolvedValue({
      title: 'Accueil',
      subtitle: '',
      featured: []
    });
    vi.mocked(getLibrary).mockResolvedValue([]);
    vi.mocked(getDashboard).mockResolvedValue({
      enrolled: 0,
      completed: 0,
      streak: 0,
      pendingActions: 0,
      focus: []
    });
    vi.mocked(getNotifications).mockResolvedValue({ items: [] });
    vi.mocked(getProfile).mockResolvedValue({
      name: '',
      role: '',
      location: '',
      avatar: '',
      badges: [],
      recentHistory: []
    });
  });

  it('switches to dark mode and persists the selection', async () => {
    render(
      <MemoryRouter
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true
        }}
      >
        <HubApp />
      </MemoryRouter>
    );

    const toggle = await screen.findByRole('button', {
      name: 'Basculer le thème'
    });

    fireEvent.click(toggle);

    await waitFor(() => {
      expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
      expect(window.localStorage.getItem('hub-theme')).toBe('dark');
    });
    expect(toggle.getAttribute('title')).toBe('Passer en mode clair');

    fireEvent.click(toggle);

    await waitFor(() => {
      expect(document.documentElement.getAttribute('data-theme')).toBe('light');
      expect(window.localStorage.getItem('hub-theme')).toBe('light');
    });
    expect(toggle.getAttribute('title')).toBe('Passer en mode sombre');
  });

  it('restores a previously selected dark mode', async () => {
    window.localStorage.setItem('hub-theme', 'dark');

    render(
      <MemoryRouter
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true
        }}
      >
        <HubApp />
      </MemoryRouter>
    );

    const toggle = await screen.findByRole('button', {
      name: 'Basculer le thème'
    });

    await waitFor(() => {
      expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
      expect(window.localStorage.getItem('hub-theme')).toBe('dark');
    });
    expect(toggle.getAttribute('title')).toBe('Passer en mode clair');
  });
});
