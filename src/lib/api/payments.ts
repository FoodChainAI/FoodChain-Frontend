import { apiClient } from './client';
import type { Payment, PaymentMethod } from '@/types';

export const paymentsApi = {
  initiate: (orderId: string, method: PaymentMethod) =>
    apiClient.post<Payment>('/payments', { orderId, method }).then((r) => r.data),
};
