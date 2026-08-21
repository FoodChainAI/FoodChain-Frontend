import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type { CartItem, Offer, OfflineAction } from '@/types';
import type { Locality } from '@/types/geo';

interface FoodChainDB extends DBSchema {
  cart: {
    key: string; // offerId
    value: CartItem;
  };
  offers_cache: {
    key: string; // offerId
    value: Offer & { cachedAt: number };
  };
  offline_queue: {
    key: string; // action id
    value: OfflineAction;
    indexes: { by_created: number };
  };
  localities_cache: {
    key: string; // locality id
    value: Locality;
  };
}

let dbPromise: Promise<IDBPDatabase<FoodChainDB>> | null = null;

export function getDB() {
  if (!dbPromise) {
    dbPromise = openDB<FoodChainDB>('foodchain', 2, {
      upgrade(db, oldVersion) {
        if (oldVersion < 1) {
          db.createObjectStore('cart', { keyPath: 'offerId' });
          db.createObjectStore('offers_cache', { keyPath: 'id' });
          const queue = db.createObjectStore('offline_queue', { keyPath: 'id' });
          queue.createIndex('by_created', 'createdAt');
        }
        if (oldVersion < 2) {
          db.createObjectStore('localities_cache', { keyPath: 'id' });
        }
      },
    });
  }
  return dbPromise;
}

// ── Localities cache (offline-first) ──────────────────────────────────────────

export async function cacheLocalities(localities: Locality[]): Promise<void> {
  const db = await getDB();
  const tx = db.transaction('localities_cache', 'readwrite');
  await Promise.all([...localities.map((l) => tx.store.put(l)), tx.done]);
}

export async function getCachedLocalities(): Promise<Locality[]> {
  const db = await getDB();
  return db.getAll('localities_cache');
}

// ── Cart ─────────────────────────────────────────────────────────────────────

export async function getCart(): Promise<CartItem[]> {
  const db = await getDB();
  return db.getAll('cart');
}

export async function setCartItem(item: CartItem): Promise<void> {
  const db = await getDB();
  await db.put('cart', item);
}

export async function removeCartItem(offerId: string): Promise<void> {
  const db = await getDB();
  await db.delete('cart', offerId);
}

export async function clearCart(): Promise<void> {
  const db = await getDB();
  await db.clear('cart');
}

// ── Offers cache ──────────────────────────────────────────────────────────────

export async function cacheOffers(offers: Offer[]): Promise<void> {
  const db = await getDB();
  const tx = db.transaction('offers_cache', 'readwrite');
  await Promise.all([
    ...offers.map((o) => tx.store.put({ ...o, cachedAt: Date.now() })),
    tx.done,
  ]);
}

export async function getCachedOffers(): Promise<Offer[]> {
  const db = await getDB();
  const all = await db.getAll('offers_cache');
  return all.map(({ cachedAt: _, ...offer }) => offer as Offer);
}

// ── Offline queue ─────────────────────────────────────────────────────────────

export async function enqueueAction(action: Omit<OfflineAction, 'id' | 'createdAt' | 'retries'>): Promise<void> {
  const db = await getDB();
  await db.put('offline_queue', {
    ...action,
    id: crypto.randomUUID(),
    createdAt: Date.now(),
    retries: 0,
  });
}

export async function getPendingActions(): Promise<OfflineAction[]> {
  const db = await getDB();
  return db.getAllFromIndex('offline_queue', 'by_created');
}

export async function removeAction(id: string): Promise<void> {
  const db = await getDB();
  await db.delete('offline_queue', id);
}

export async function incrementRetry(action: OfflineAction): Promise<void> {
  const db = await getDB();
  await db.put('offline_queue', { ...action, retries: action.retries + 1 });
}
