import { useState, useEffect, useCallback } from 'react';
import { getUser, logoutUser as logout } from '../services/authService';

export function useAuth() {
  const [user, setUser] = useState(() => getUser());

  const refreshUser = useCallback(() => {
    setUser(getUser());
  }, []);

  const logoutUser = useCallback(() => {
    logout();
    setUser(null);
  }, []);

  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === 'agriguide_user') {
        refreshUser();
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [refreshUser]);

  return {
    user,
    isAuthenticated: Boolean(user),
    refreshUser,
    logoutUser,
  };
}
