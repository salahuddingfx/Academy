const BASE = import.meta.env.VITE_API_URL || '';

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  let data = {};
  try {
    data = await res.json();
  } catch {
    data = {};
  }

  if (!res.ok) {
    throw { status: res.status, ...data };
  }

  return data;
}

export const api = {
  login: (body) => request('/api/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  logout: () => request('/api/auth/logout', { method: 'POST' }),
  me: () => request('/api/auth/me'),

  // Admin
  getStats: () => request('/api/admin/stats'),
  getUsers: (role = '') =>
    request(`/api/admin/users${role ? `?role=${encodeURIComponent(role)}` : ''}`),
  createUser: (body) =>
    request('/api/admin/users', { method: 'POST', body: JSON.stringify(body) }),
  updateUser: (id, body) =>
    request(`/api/admin/users/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteUser: (id) => request(`/api/admin/users/${id}`, { method: 'DELETE' }),

  // Staff
  getSubmissions: () => request('/api/staff/submissions'),
  gradeSubmission: (id, body) =>
    request(`/api/staff/submissions/${id}/grade`, { method: 'PUT', body: JSON.stringify(body) }),
  getContacts: () => request('/api/staff/contacts'),
  updateContactStatus: (id, status) =>
    request(`/api/staff/contacts/${id}`, { method: 'PUT', body: JSON.stringify({ status }) }),
  getReviews: () => request('/api/reviews'),
  deleteReview: (id) => request(`/api/staff/reviews/${id}`, { method: 'DELETE' }),
};
