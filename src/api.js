const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const api = {
  // Auth
  register: async (data) => {
    const res = await fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(data),
    });
    return res.json();
  },

  login: async (data) => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(data),
    });
    return res.json();
  },

  logout: async () => {
    const res = await fetch(`${BASE_URL}/auth/logout`, {
      method: 'POST',
      credentials: 'include',
    });
    return res.json();
  },

  getMe: async () => {
    const res = await fetch(`${BASE_URL}/auth/me`, {
      credentials: 'include',
    });
    return res.json();
  },

  toggleWatchlist: async (symbol) => {
    const res = await fetch(`${BASE_URL}/auth/watchlist`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ symbol }),
    });
    return res.json();
  },

  // Crypto
  getAssets: async () => {
    const res = await fetch(`${BASE_URL}/crypto/assets`, {
      credentials: 'include',
    });
    return res.json();
  },

  getAsset: async (symbol) => {
    const res = await fetch(`${BASE_URL}/crypto/assets/${symbol}`, {
      credentials: 'include',
    });
    return res.json();
  },
};