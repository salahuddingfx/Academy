import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../utils/api';

const STAFF_ROLES = ['admin', 'instructor', 'moderator'];
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let active = true;
    async function checkSession() {
      try {
        const res = await api.me();
        if (active && res?.ok && STAFF_ROLES.includes(res.user?.role)) {
          setCurrentUser(res.user);
        }
      } catch {
        // not logged in or backend offline
      } finally {
        if (active) setChecking(false);
      }
    }
    checkSession();
    return () => {
      active = false;
    };
  }, []);

  async function login(emailOrUsername, password) {
    try {
      const res = await api.login({ emailOrUsername, password });
      if (!res?.ok || !res.user) {
        return { ok: false, message: res?.message || 'Invalid credentials.' };
      }
      if (!STAFF_ROLES.includes(res.user.role)) {
        await api.logout().catch(() => {});
        return {
          ok: false,
          message: 'Access denied. Only Admin, Instructor, or Moderator accounts can sign in here.',
        };
      }
      setCurrentUser(res.user);
      return { ok: true, user: res.user };
    } catch (err) {
      return {
        ok: false,
        message: err?.message || 'Could not reach server. Make sure the PHP API is running.',
      };
    }
  }

  async function logout() {
    await api.logout().catch(() => {});
    setCurrentUser(null);
  }

  return (
    <AuthContext.Provider value={{ currentUser, checking, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
