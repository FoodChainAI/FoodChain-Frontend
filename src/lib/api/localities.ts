import { apiClient } from './client';
import type { Locality, LocalityLevel } from '@/types/geo';

export const localitiesApi = {
  list: (params: { parentId?: string; level?: LocalityLevel } = {}) =>
    apiClient.get<Locality[]>('/localities', { params }).then((r) => r.data),

  search: (q: string) =>
    apiClient.get<Locality[]>('/localities/search', { params: { q } }).then((r) => r.data),

  nearest: (lat: number, lng: number) =>
    apiClient.get<Locality>('/localities/nearest', { params: { lat, lng } }).then((r) => r.data),
};
