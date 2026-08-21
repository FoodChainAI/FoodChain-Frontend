import { apiClient } from './client';
import type { Offer } from '@/types';

export interface OfferFilters {
  category?: string;
  location?: string;
  available?: boolean;
}

export interface CreateOfferPayload {
  productId: string;
  quantity: number;
  price: number;
  location: string;
}

export const offersApi = {
  search: (filters: OfferFilters = {}) =>
    apiClient.get<Offer[]>('/offers', { params: filters }).then((r) => r.data),

  mine: () => apiClient.get<Offer[]>('/offers/mine').then((r) => r.data),

  getById: (id: string) =>
    apiClient.get<Offer>(`/offers/${id}`).then((r) => r.data),

  create: (data: CreateOfferPayload) =>
    apiClient.post<Offer>('/offers', data).then((r) => r.data),

  updateStock: (id: string, quantity: number) =>
    apiClient.patch<Offer>(`/offers/${id}/stock`, { quantity }).then((r) => r.data),
};
