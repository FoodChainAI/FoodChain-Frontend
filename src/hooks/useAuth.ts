'use client';
import { useEffect } from 'react';
import { useAuthStore } from '@/lib/auth/authStore';

export function useAuth() {
  const store = useAuthStore();

  useEffect(() => {
    if (!store.isAuthenticated) {
      store.hydrate();
    }
  }, []);

  return store;
}
