'use client';
import { useEffect, useState, useCallback } from 'react';
import {
  getCart,
  setCartItem,
  removeCartItem,
  clearCart,
} from '@/lib/offline/idb';
import type { CartItem, Offer } from '@/types';

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCart().then((cart) => {
      setItems(cart);
      setLoading(false);
    });
  }, []);

  const addItem = useCallback(async (offer: Offer, quantity: number) => {
    const existing = items.find((i) => i.offerId === offer.id);
    const newItem: CartItem = {
      offerId: offer.id,
      offer,
      quantity: existing ? existing.quantity + quantity : quantity,
    };
    await setCartItem(newItem);
    setItems((prev) => {
      const filtered = prev.filter((i) => i.offerId !== offer.id);
      return [...filtered, newItem];
    });
  }, [items]);

  const updateQuantity = useCallback(async (offerId: string, quantity: number) => {
    const item = items.find((i) => i.offerId === offerId);
    if (!item) return;
    if (quantity <= 0) {
      await removeCartItem(offerId);
      setItems((prev) => prev.filter((i) => i.offerId !== offerId));
    } else {
      const updated = { ...item, quantity };
      await setCartItem(updated);
      setItems((prev) => prev.map((i) => (i.offerId === offerId ? updated : i)));
    }
  }, [items]);

  const removeItem = useCallback(async (offerId: string) => {
    await removeCartItem(offerId);
    setItems((prev) => prev.filter((i) => i.offerId !== offerId));
  }, []);

  const clear = useCallback(async () => {
    await clearCart();
    setItems([]);
  }, []);

  const total = items.reduce((sum, i) => sum + i.offer.price * i.quantity, 0);
  const count = items.reduce((sum, i) => sum + i.quantity, 0);

  return { items, loading, total, count, addItem, updateQuantity, removeItem, clear };
}
