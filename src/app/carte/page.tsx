'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { useQuery } from '@tanstack/react-query';
import { MapPin, Search, Layers, Locate, WifiOff } from 'lucide-react';
import { localitiesApi } from '@/lib/api/localities';
import { cacheLocalities, getCachedLocalities } from '@/lib/offline/idb';
import { useNetworkStatus } from '@/hooks/useNetworkStatus';
import { Container } from '@/components/layout/Container';
import type { Locality, LocalityLevel } from '@/types/geo';

// Map is client-only (MapLibre needs the browser).
const MapView = dynamic(() => import('@/components/geo/MapView').then((m) => m.MapView), {
  ssr: false,
  loading: () => <div className="flex h-full w-full items-center justify-center bg-forest-50 text-sm text-stone-400">Chargement de la carte…</div>,
});

const LEVELS: { value: LocalityLevel; label: string; dot: string }[] = [
  { value: 'REGION', label: 'Régions', dot: 'bg-forest-600' },
  { value: 'DEPARTEMENT', label: 'Départements', dot: 'bg-gold-500' },
  { value: 'ARRONDISSEMENT', label: 'Arrondissements', dot: 'bg-sky-500' },
];

export default function CartePage() {
  const isOnline = useNetworkStatus();
  const [activeLevels, setActiveLevels] = useState<Set<LocalityLevel>>(
    new Set(['REGION', 'DEPARTEMENT', 'ARRONDISSEMENT'])
  );
  const [regionId, setRegionId] = useState('');
  const [search, setSearch] = useState('');
  const [focus, setFocus] = useState<{ lat: number; lng: number } | null>(null);
  const [locating, setLocating] = useState(false);

  const { data: localities = [], isLoading } = useQuery({
    queryKey: ['localities-all'],
    queryFn: async () => {
      if (!isOnline) return getCachedLocalities();
      const [regions, departements, arrondissements] = await Promise.all([
        localitiesApi.list({ level: 'REGION' }),
        localitiesApi.list({ level: 'DEPARTEMENT' }),
        localitiesApi.list({ level: 'ARRONDISSEMENT' }),
      ]);
      const all = [...regions, ...departements, ...arrondissements];
      await cacheLocalities(all);
      return all;
    },
    staleTime: 24 * 60 * 60 * 1000,
  });

  const byId = useMemo(() => new Map(localities.map((l) => [l.id, l])), [localities]);
  const regions = useMemo(() => localities.filter((l) => l.level === 'REGION'), [localities]);

  const regionOf = (loc: Locality): string => {
    let cur: Locality | undefined = loc;
    while (cur && cur.level !== 'REGION' && cur.parentId) {
      cur = byId.get(cur.parentId);
    }
    return cur?.level === 'REGION' ? cur.id : '';
  };

  const filtered = useMemo(
    () =>
      localities.filter(
        (l) =>
          activeLevels.has(l.level) &&
          (regionId === '' || regionOf(l) === regionId) &&
          (search === '' || l.name.toLowerCase().includes(search.toLowerCase()))
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [localities, activeLevels, regionId, search]
  );

  function toggleLevel(level: LocalityLevel) {
    setActiveLevels((prev) => {
      const next = new Set(prev);
      if (next.has(level)) next.delete(level);
      else next.add(level);
      return next;
    });
  }

  function useMyPosition() {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const nearest = await localitiesApi.nearest(pos.coords.latitude, pos.coords.longitude);
          setFocus({ lat: nearest.latitude, lng: nearest.longitude });
          setSearch(nearest.name);
        } catch {
          setFocus({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        } finally {
          setLocating(false);
        }
      },
      // Silent degradation on refusal/failure.
      () => setLocating(false),
      { timeout: 8000 }
    );
  }

  return (
    <Container className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl font-bold text-forest-950">Carte des localités</h1>
          <p className="mt-0.5 text-sm text-stone-500">
            Régions, départements et zones de production — filtrez et explorez.
          </p>
        </div>
        <button
          onClick={useMyPosition}
          disabled={locating}
          className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-forest-950/10 bg-white px-3 py-2 text-sm font-medium text-forest-700 transition-colors hover:border-forest-300 disabled:opacity-60"
        >
          <Locate className={`h-4 w-4 ${locating ? 'animate-pulse' : ''}`} />
          <span className="hidden sm:inline">Ma position</span>
        </button>
      </div>

      {!isOnline && (
        <div className="flex items-center gap-2 rounded-xl bg-gold-50 px-4 py-3 text-sm text-gold-700 ring-1 ring-gold-200">
          <WifiOff className="h-4 w-4" /> Localités du cache — les fonds de carte nécessitent une connexion.
        </div>
      )}

      {/* Filters */}
      <div className="space-y-3 rounded-2xl border border-forest-950/[0.06] bg-white p-4 shadow-card">
        <div className="flex flex-wrap items-center gap-2">
          <Layers className="h-4 w-4 text-stone-400" />
          {LEVELS.map((lv) => (
            <button
              key={lv.value}
              onClick={() => toggleLevel(lv.value)}
              className={`flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                activeLevels.has(lv.value)
                  ? 'bg-forest-700 text-white'
                  : 'border border-forest-950/10 bg-white text-stone-500'
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${lv.dot}`} />
              {lv.label}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <select
            value={regionId}
            onChange={(e) => setRegionId(e.target.value)}
            className="rounded-xl border border-forest-950/10 bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-forest-500"
          >
            <option value="">Toutes les régions</option>
            {regions.map((r) => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher une localité…"
              className="w-full rounded-xl border border-forest-950/10 bg-white py-2.5 pl-9 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-forest-500"
            />
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="h-[55vh] overflow-hidden rounded-2xl border border-forest-950/[0.06] shadow-card">
        {isLoading ? (
          <div className="flex h-full items-center justify-center bg-forest-50 text-sm text-stone-400">Chargement…</div>
        ) : (
          <MapView localities={filtered} focus={focus} />
        )}
      </div>

      {/* List (works without the map) */}
      <div>
        <p className="mb-2 text-sm font-semibold text-stone-600">
          {filtered.length} localité{filtered.length > 1 ? 's' : ''}
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          {filtered.slice(0, 60).map((l) => (
            <button
              key={l.id}
              onClick={() => setFocus({ lat: l.latitude, lng: l.longitude })}
              className="flex cursor-pointer items-center gap-3 rounded-xl border border-forest-950/[0.06] bg-white p-3 text-left shadow-card transition-colors hover:border-forest-200"
            >
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                l.level === 'REGION' ? 'bg-forest-50 text-forest-700'
                : l.level === 'DEPARTEMENT' ? 'bg-gold-50 text-gold-700'
                : 'bg-sky-50 text-sky-700'
              }`}>
                <MapPin className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-forest-950">{l.name}</p>
                <p className="text-xs capitalize text-stone-400">{l.level.toLowerCase()}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </Container>
  );
}
