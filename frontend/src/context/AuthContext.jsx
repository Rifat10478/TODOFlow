import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import * as authService from '../services/authService.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('user')); } catch { return null; }
  });

  const saveSession = useCallback((data) => {
    if (data.access) localStorage.setItem('access_token', data.access);
    if (data.refresh) localStorage.setItem('refresh_token', data.refresh);
    if (data.user) {
      localStorage.setItem('user', JSON.stringify(data.user));
      setUser(data.user);
    }
  }, []);

  const login = useCallback(async (username, password) => {
    const data = await authService.login({ username, password });
    saveSession(data);
    const me = await authService.fetchMe().catch(() => data.user);
    if (me) { localStorage.setItem('user', JSON.stringify(me)); setUser(me); }
    return me;
  }, [saveSession]);

  const register = useCallback(async (payload) => {
    const data = await authService.register(payload);
    saveSession(data);
    return data.user;
  }, [saveSession]);

  const logout = useCallback(() => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user');
    setUser(null);
  }, []);

  const updateUser = useCallback((u) => {
    localStorage.setItem('user', JSON.stringify(u));
    setUser(u);
  }, []);

  const value = useMemo(
    () => ({ user, login, register, logout, updateUser, isAuthenticated: !!user }),
    [user, login, register, logout, updateUser],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
