'use client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ordersApi } from '@/lib/api/orders';
import { Card } from '@/components/ui/Card';
import { StatusPill } from '@/components/ui/StatusPill';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { ClipboardList, Truck } from 'lucide-react';
import { toast } from '@/lib/toast';
import { Container } from '@/components/layout/Container';
import type { Order } from '@/types';

export default function CommandesRecuesPage() {
  const qc = useQueryClient();

  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['orders-received'],
    queryFn: ordersApi.received,
  });

  const confirmMutation = useMutation({
    mutationFn: ordersApi.confirm,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['orders-received'] }); toast.success('Commande confirmée'); },
    onError: () => toast.error('Erreur lors de la confirmation'),
  });

  const shipMutation = useMutation({
    mutationFn: ordersApi.ship,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['orders-received'] }); toast.success('Commande expédiée'); },
    onError: () => toast.error('Erreur lors de l\'expédition'),
  });

  const deliverMutation = useMutation({
    mutationFn: ordersApi.deliver,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['orders-received'] }); toast.success('Commande livrée'); },
    onError: () => toast.error('Erreur'),
  });

  if (isLoading) {
    return (
      <Container className="space-y-3">
        {[1, 2, 3].map((i) => <Skeleton key={i} className="h-28 rounded-2xl" />)}
      </Container>
    );
  }

  if (orders.length === 0) {
    return (
      <Container>
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-forest-50">
            <ClipboardList className="h-7 w-7 text-forest-400" />
          </div>
          <p className="mt-4 font-heading font-semibold text-forest-950">Aucune commande reçue</p>
          <p className="mt-1 text-sm text-stone-400">Vos commandes apparaîtront ici</p>
        </div>
      </Container>
    );
  }

  return (
    <Container className="space-y-4">
      <h1 className="font-heading text-2xl font-bold text-forest-950">Commandes reçues</h1>
      {orders.map((order: Order) => (
        <Card key={order.id} className="space-y-3">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-mono text-stone-400">#{order.id.slice(0, 8)}</p>
              <p className="text-xs text-stone-500">
                {new Date(order.createdAt).toLocaleDateString('fr-FR', {
                  day: '2-digit', month: 'long',
                })}
              </p>
            </div>
            <StatusPill status={order.status} />
          </div>

          <div className="space-y-1">
            {order.lines.map((line) => (
              <div key={line.id} className="flex justify-between text-sm">
                <span className="text-stone-600">Qté : {line.quantity}</span>
                <span className="font-medium">{line.lineTotal.toLocaleString('fr-FR')} FCFA</span>
              </div>
            ))}
          </div>

          <div className="border-t border-stone-100 pt-2 flex items-center justify-between">
            <span className="font-bold text-forest-700">
              {order.total.toLocaleString('fr-FR')} FCFA
            </span>
            <div className="flex gap-2">
              {order.status === 'EN_ATTENTE' && (
                <Button
                  size="sm"
                  loading={confirmMutation.isPending}
                  onClick={() => confirmMutation.mutate(order.id)}
                >
                  Confirmer
                </Button>
              )}
              {order.status === 'PAYEE' && (
                <Button
                  size="sm"
                  variant="secondary"
                  loading={shipMutation.isPending}
                  onClick={() => shipMutation.mutate(order.id)}
                >
                  <Truck className="h-3.5 w-3.5" /> Expédier
                </Button>
              )}
              {order.status === 'EXPEDIEE' && (
                <Button
                  size="sm"
                  loading={deliverMutation.isPending}
                  onClick={() => deliverMutation.mutate(order.id)}
                >
                  Marquer livré
                </Button>
              )}
            </div>
          </div>
        </Card>
      ))}
    </Container>
  );
}
