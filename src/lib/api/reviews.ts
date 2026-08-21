import { apiClient } from './client';
import type { Review } from '@/types';

export const reviewsApi = {
  create: (orderId: string, rating: number, comment?: string) =>
    apiClient.post<Review>('/reviews', { orderId, rating, comment }).then((r) => r.data),
};
