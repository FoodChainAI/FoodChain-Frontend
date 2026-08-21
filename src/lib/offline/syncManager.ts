import { getPendingActions, removeAction, incrementRetry } from './idb';
import { ordersApi, type CreateOrderPayload } from '@/lib/api/orders';
import type { OfflineAction } from '@/types';

const MAX_RETRIES = 3;

export async function syncPendingActions(): Promise<{ synced: number; failed: number }> {
  const actions = await getPendingActions();
  let synced = 0;
  let failed = 0;

  for (const action of actions) {
    if (action.retries >= MAX_RETRIES) {
      await removeAction(action.id);
      failed++;
      continue;
    }
    try {
      await dispatchAction(action);
      await removeAction(action.id);
      synced++;
    } catch {
      await incrementRetry(action);
      failed++;
    }
  }

  return { synced, failed };
}

async function dispatchAction(action: OfflineAction): Promise<void> {
  switch (action.type) {
    case 'CREATE_ORDER':
      await ordersApi.create(action.payload as CreateOrderPayload);
      break;
    default:
      throw new Error(`Unknown action type: ${action.type}`);
  }
}
