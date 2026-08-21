'use client';
import { useEffect, useRef } from 'react';
import 'maplibre-gl/dist/maplibre-gl.css';
import type { Locality, LocalityLevel } from '@/types/geo';

const LEVEL_COLOR: Record<LocalityLevel, string> = {
  REGION: '#027a48',
  DEPARTEMENT: '#f79009',
  ARRONDISSEMENT: '#0ea5e9',
};

// OpenStreetMap raster style — no API key, cacheable, no Google Maps.
const OSM_STYLE = {
  version: 8 as const,
  sources: {
    osm: {
      type: 'raster' as const,
      tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
      tileSize: 256,
      attribution: '© OpenStreetMap',
    },
  },
  layers: [{ id: 'osm', type: 'raster' as const, source: 'osm' }],
};

interface MapViewProps {
  localities: Locality[];
  focus?: { lat: number; lng: number } | null;
}

export function MapView({ localities, focus }: MapViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapRef = useRef<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const markersRef = useRef<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const maplibreRef = useRef<any>(null);

  // Init map once (client-only dynamic import to avoid SSR window access).
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const maplibregl = (await import('maplibre-gl')).default;
      if (cancelled || !containerRef.current) return;
      maplibreRef.current = maplibregl;
      const map = new maplibregl.Map({
        container: containerRef.current,
        style: OSM_STYLE,
        center: [12.5, 5.6], // Cameroon
        zoom: 5.2,
        attributionControl: { compact: true },
      });
      map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
      map.addControl(new maplibregl.GeolocateControl({ trackUserLocation: false }), 'top-right');
      mapRef.current = map;
    })();
    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  // Sync markers whenever the filtered list changes.
  useEffect(() => {
    const map = mapRef.current;
    const maplibregl = maplibreRef.current;
    if (!map || !maplibregl) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    for (const loc of localities) {
      const el = document.createElement('div');
      el.style.width = '14px';
      el.style.height = '14px';
      el.style.borderRadius = '9999px';
      el.style.border = '2px solid white';
      el.style.boxShadow = '0 1px 4px rgba(0,0,0,0.35)';
      el.style.cursor = 'pointer';
      el.style.background = LEVEL_COLOR[loc.level];

      const popup = new maplibregl.Popup({ offset: 14, closeButton: false }).setHTML(
        `<div style="font-family:system-ui;font-size:12px">
           <strong>${loc.name}</strong><br/>
           <span style="color:#666">${loc.level.toLowerCase()}</span>
           ${loc.approximate ? '<br/><span style="color:#b54708">◦ position approximative</span>' : ''}
         </div>`
      );
      const marker = new maplibregl.Marker({ element: el })
        .setLngLat([Number(loc.longitude), Number(loc.latitude)])
        .setPopup(popup)
        .addTo(map);
      markersRef.current.push(marker);
    }
  }, [localities]);

  // Fly to a focused locality.
  useEffect(() => {
    if (focus && mapRef.current) {
      mapRef.current.flyTo({ center: [focus.lng, focus.lat], zoom: 9, speed: 1.2 });
    }
  }, [focus]);

  return <div ref={containerRef} className="h-full w-full" />;
}
