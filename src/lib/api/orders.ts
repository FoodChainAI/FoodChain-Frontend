import { apiClient } from './client';
import type { Order } from '@/types';

export interface OrderLinePayload {
  offerId: string;
  quantity: number;
}

export interface CreateOrderPayload {
  lines: OrderLinePayload[];
}

export const ordersApi = {
  create: (data: CreateOrderPayload) =>
    apiClient.post<Order>('/orders', data).then((r) => r.data),

  myOrders: () => apiClient.get<Order[]>('/orders').then((r) => r.data),

  received: () => apiClient.get<Order[]>('/orders/received').then((r) => r.data),

  getById: (id: string) =>
    apiClient.get<Order>(`/orders/${id}`).then((r) => r.data),

  confirm: (id: string) =>
    apiClient.post<Order>(`/orders/${id}/confirm`).then((r) => r.data),

  ship: (id: string) =>
    apiClient.post<Order>(`/orders/${id}/ship`).then((r) => r.data),

  deliver: (id: string) =>
    apiClient.post<Order>(`/orders/${id}/deliver`).then((r) => r.data),

  cancel: (id: string) =>
    apiClient.post<Order>(`/orders/${id}/cancel`).then((r) => r.data),
};
