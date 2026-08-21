'use client';
import { useEffect } from 'react';

export function PwaRegister() {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker
          .register('/sw.js')
          .then((reg) => console.info('[SW] registered', reg.scope))
          .catch((err) => console.warn('[SW] registration failed', err));
      });
    }
  }, []);

  return null;
}
