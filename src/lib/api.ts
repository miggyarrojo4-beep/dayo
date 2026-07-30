
const API_BASE = '/api';

async function request(path: string, options: RequestInit = {}) {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await response.json();

  if (!response.ok) throw new Error(data.error || 'Request failed');
  return data;
}

export const api = {
  auth: {
    login: (email: string) => request('/users/login', { method: 'POST', body: JSON.stringify({ email }) }),
    me: () => request('/users/me'),
  },
  courts: {
    list: () => request('/courts'),
    get: (id: string) => request(`/courts/${id}`),
    create: (data: any) => request('/courts', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) => request(`/courts/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  },
  reservations: {
    create: (data: any) => request('/reservations', { method: 'POST', body: JSON.stringify(data) }),
    list: (page = 1) => request(`/reservations?page=${page}`),
    cancel: (id: string) => request(`/reservations/${id}/cancel`, { method: 'POST' }),
    getAvailability: (courtId: string, date: string) => request(`/courts/${courtId}/availability?date=${date}`),
  },
  payments: {
    submitProof: (data: any) => request('/payments/submit-proof', { method: 'POST', body: JSON.stringify(data) }),
    approve: (id: string) => request(`/payments/approve/${id}`, { method: 'POST' }),
    reject: (id: string, reason: string) => request(`/payments/reject/${id}`, { method: 'POST', body: JSON.stringify({ reason }) }),
  },
  promoCodes: {
    validate: (code: string) => request('/promo-codes/validate', { method: 'POST', body: JSON.stringify({ code }) }),
  },
  notifications: {
    list: () => request('/notifications'),
    markRead: (id: string) => request(`/notifications/${id}/read`, { method: 'PUT' }),
  },
  favorites: {
    list: () => request('/favorites'),
    add: (courtId: string) => request(`/favorites/${courtId}`, { method: 'POST' }),
    remove: (courtId: string) => request(`/favorites/${courtId}`, { method: 'DELETE' }),
  },
  reviews: {
    listMy: () => request('/reviews/my'),
    listForCourt: (courtId: string) => request(`/reviews/court/${courtId}`),
    create: (data: any) => request('/reviews', { method: 'POST', body: JSON.stringify(data) }),
  },
  admin: {
    stats: () => request('/admin/stats'),
    analytics: () => request('/admin/analytics'),
    users: {
      list: () => request('/admin/users'),
      update: (id: string, data: any) => request(`/admin/users/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
      delete: (id: string) => request(`/admin/users/${id}`, { method: 'DELETE' }),
    },
    auditLogs: () => request('/admin/audit-logs'),
    pendingPayments: () => request('/admin/pending-payments'),
    announcements: {
      list: () => request('/admin/announcements'),
      create: (data: any) => request('/admin/announcements', { method: 'POST', body: JSON.stringify(data) }),
    },
    settings: {
      get: () => request('/admin/settings'),
      update: (data: any) => request('/admin/settings', { method: 'PATCH', body: JSON.stringify(data) }),
    }
  }
};
