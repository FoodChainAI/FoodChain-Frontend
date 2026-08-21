import { Badge } from './Badge';
import type { OrderStatus } from '@/types';

const STATUS_CONFIG: Record<
  OrderStatus,
  { label: string; variant: 'green' | 'amber' | 'red' | 'gray' | 'blue'; dot: string }
> = {
  EN_ATTENTE: { label: 'En attente', variant: 'amber', dot: 'bg-gold-500' },
  CONFIRMEE: { label: 'Confirmée', variant: 'blue', dot: 'bg-sky-500' },
  PAYEE: { label: 'Payée', variant: 'green', dot: 'bg-forest-500' },
  EXPEDIEE: { label: 'Expédiée', variant: 'blue', dot: 'bg-sky-500' },
  LIVREE: { label: 'Livrée', variant: 'green', dot: 'bg-forest-500' },
  ANNULEE: { label: 'Annulée', variant: 'red', dot: 'bg-red-500' },
};

export function StatusPill({ status }: { status: OrderStatus }) {
  const config = STATUS_CONFIG[status];
  return (
    <Badge variant={config.variant}>
      <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
      {config.label}
    </Badge>
  );
}
