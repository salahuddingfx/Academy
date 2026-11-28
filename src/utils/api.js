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
  // Health
  health: () => request('/api/health'),

  // Auth
  signup: (body) => request('/api/auth/signup', { method: 'POST', body: JSON.stringify(body) }),
  login: (body) => request('/api/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  logout: () => request('/api/auth/logout', { method: 'POST' }),
  me: () => request('/api/auth/me'),
  forgotPassword: (body) =>
    request('/api/auth/forgot-password', { method: 'POST', body: JSON.stringify(body) }),
  verifyOtp: (body) =>
    request('/api/auth/verify-otp', { method: 'POST', body: JSON.stringify(body) }),
  verifyResetToken: (body) =>
    request('/api/auth/verify-reset-token', { method: 'POST', body: JSON.stringify(body) }),
  resetPassword: (body) =>
    request('/api/auth/reset-password', { method: 'POST', body: JSON.stringify(body) }),
  changePassword: (body) =>
    request('/api/auth/change-password', { method: 'PUT', body: JSON.stringify(body) }),

  // Profile
  getProfile: () => request('/api/users/profile'),
  updateProfile: (body) =>
    request('/api/users/profile', { method: 'PUT', body: JSON.stringify(body) }),

  // Submissions
  getSubmissions: () => request('/api/submissions'),
  getAllSubmissions: () => request('/api/submissions/all'),
  submitTask: (body) =>
    request('/api/submissions', { method: 'POST', body: JSON.stringify(body) }),

  // Reviews
  getReviews: () => request('/api/reviews'),
  postReview: (body) => request('/api/reviews', { method: 'POST', body: JSON.stringify(body) }),
  deleteReview: (id) => request(`/api/reviews/${id}`, { method: 'DELETE' }),

  // Quizzes
  getQuizScores: () => request('/api/quizzes/scores'),
  saveQuizScore: (body) =>
    request('/api/quizzes/scores', { method: 'POST', body: JSON.stringify(body) }),

  // Bookmarks & Notes
  getBookmarks: () => request('/api/bookmarks'),
  toggleBookmark: (taskKey) =>
    request('/api/bookmarks/toggle', { method: 'POST', body: JSON.stringify({ taskKey }) }),
  getNotes: () => request('/api/notes'),
  saveNote: (taskKey, content) =>
    request(`/api/notes/${encodeURIComponent(taskKey)}`, {
      method: 'PUT',
      body: JSON.stringify({ content }),
    }),
  deleteNote: (taskKey) =>
    request(`/api/notes/${encodeURIComponent(taskKey)}`, { method: 'DELETE' }),

  // Leaderboard
  getLeaderboard: () => request('/api/leaderboard'),

  // Contact
  sendContact: (body) =>
    request('/api/contact', { method: 'POST', body: JSON.stringify(body) }),

  // Admin
  getAdminStats: () => request('/api/admin/stats'),
  getAdminUsers: (role = '') =>
    request(`/api/admin/users${role ? `?role=${encodeURIComponent(role)}` : ''}`),
  createAdminUser: (body) =>
    request('/api/admin/users', { method: 'POST', body: JSON.stringify(body) }),
  updateAdminUser: (id, body) =>
    request(`/api/admin/users/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteAdminUser: (id) => request(`/api/admin/users/${id}`, { method: 'DELETE' }),

  // Employee / Staff
  getStaffSubmissions: () => request('/api/staff/submissions'),
  gradeSubmission: (id, body) =>
    request(`/api/staff/submissions/${id}/grade`, { method: 'PUT', body: JSON.stringify(body) }),
  getStaffContacts: () => request('/api/staff/contacts'),
  updateContactStatus: (id, status) =>
    request(`/api/staff/contacts/${id}`, { method: 'PUT', body: JSON.stringify({ status }) }),
  moderateDeleteReview: (id) =>
    request(`/api/staff/reviews/${id}`, { method: 'DELETE' }),
};
