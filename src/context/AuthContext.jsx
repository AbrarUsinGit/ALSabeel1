import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { checkIsAdmin, signIn, signOutAdmin, subscribeToAuth } from '../services/auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [state, setState] = useState({ user: null, isAdmin: false, loading: true });

  useEffect(() => {
    let active = true;
    const unsubscribe = subscribeToAuth(async (user) => {
      if (!user) {
        if (active) setState({ user: null, isAdmin: false, loading: false });
        return;
      }
      const isAdmin = await checkIsAdmin(user.uid);
      if (active) setState({ user, isAdmin, loading: false });
    });
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const login = useCallback(async (email, password) => {
    const user = await signIn(email, password);
    const isAdmin = await checkIsAdmin(user.uid);
    if (!isAdmin) {
      await signOutAdmin();
      throw Object.assign(new Error('This account is not authorised to manage the catalogue.'), {
        code: 'app/not-admin',
      });
    }
    setState({ user, isAdmin: true, loading: false });
    return user;
  }, []);

  const logout = useCallback(async () => {
    await signOutAdmin();
    setState({ user: null, isAdmin: false, loading: false });
  }, []);

  const value = useMemo(() => ({ ...state, login, logout }), [state, login, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
