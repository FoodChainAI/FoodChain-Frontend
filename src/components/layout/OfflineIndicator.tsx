'use client';
import { WifiOff, Wifi } from 'lucide-react';
import { useNetworkStatus } from '@/hooks/useNetworkStatus';
import { clsx } from 'clsx';

export function OfflineIndicator() {
  const isOnline = useNetworkStatus();

  return (
    <div
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 flex items-center justify-center gap-2 py-1.5 text-xs font-medium transition-all duration-300',
        isOnline
          ? '-translate-y-full opacity-0'
          : 'translate-y-0 opacity-100 bg-amber-500 text-white'
      )}
    >
      <WifiOff className="h-3.5 w-3.5" />
      Mode hors-ligne — les données affichées viennent du cache
    </div>
  );
}

export function NetworkBadge() {
  const isOnline = useNetworkStatus();
  return (
    <div
      className={clsx(
        'flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium',
        isOnline
          ? 'bg-forest-50 text-forest-700'
          : 'bg-amber-50 text-amber-700'
      )}
    >
      {isOnline ? (
        <><Wifi className="h-3 w-3" /> En ligne</>
      ) : (
        <><WifiOff className="h-3 w-3" /> Hors-ligne</>
      )}
    </div>
  );
}
