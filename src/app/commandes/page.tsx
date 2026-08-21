'use client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ordersApi } from '@/lib/api/orders';
import { reviewsApi } from '@/lib/api/reviews';
import { Card } from '@/components/ui/Card';
import { StatusPill } from '@/components/ui/StatusPill';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { ClipboardList, Star } from 'lucide-react';
import { useState } from 'react';
import { toast } from '@/lib/toast';
import { Container } from '@/components/layout/Container';
import type { Order } from '@/types';

export default function CommandesPage() {
  const qc = useQueryClient();
  const [reviewOpen, setReviewOpen] = useState<string | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['orders'],
    queryFn: ordersApi.myOrders,
  });

  const cancelMutation = useMutation({
    mutationFn: ordersApi.cancel,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['orders'] });
      toast.success('Commande annulée');
    },
    onError: () => toast.error('Impossible d\'annuler cette commande'),
  });

  const reviewMutation = useMutation({
    mutationFn: ({ orderId }: { orderId: string }) =>
      reviewsApi.create(orderId, rating, comment || undefined),
    onSuccess: () => {
      setReviewOpen(null);
      setRating(5);
      setComment('');
      toast.success('Avis publié, merci !');
    },
    onError: () => toast.error('Erreur lors de la publication'),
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
          <p className="mt-4 font-heading font-semibold text-forest-950">Aucune commande</p>
          <p className="mt-1 text-sm text-stone-400">Vos commandes apparaîtront ici</p>
        </div>
      </Container>
    );
  }

  return (
    <Container className="space-y-4">
      <h1 className="font-heading text-2xl font-bold text-forest-950">Mes commandes</h1>
      {orders.map((order: Order) => (
        <Card key={order.id} className="space-y-3">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-mono text-stone-400">#{order.id.slice(0, 8)}</p>
              <p className="text-xs text-stone-500">
                {new Date(order.createdAt).toLocaleDateString('fr-FR', {
                  day: '2-digit', month: 'long', year: 'numeric',
                })}
              </p>
            </div>
            <StatusPill status={order.status} />
          </div>

          <div className="space-y-1">
            {order.lines.map((line) => (
              <div key={line.id} className="flex justify-between text-sm">
                <span className="text-stone-600">{line.quantity} × offre</span>
                <span className="font-medium">{line.lineTotal.toLocaleString('fr-FR')} FCFA</span>
              </div>
            ))}
          </div>

          <div className="border-t border-stone-100 pt-2 flex items-center justify-between">
            <span className="font-bold text-forest-700">
              {order.total.toLocaleString('fr-FR')} FCFA
            </span>
            <div className="flex gap-2">
              {(order.status === 'EN_ATTENTE' || order.status === 'CONFIRMEE') && (
                <Button
                  variant="ghost"
                  size="sm"
                  loading={cancelMutation.isPending}
                  onClick={() => cancelMutation.mutate(order.id)}
                >
                  Annuler
                </Button>
              )}
              {order.status === 'LIVREE' && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setReviewOpen(order.id)}
                >
                  <Star className="h-3.5 w-3.5" /> Noter
                </Button>
              )}
            </div>
          </div>

          {/* Inline review form */}
          {reviewOpen === order.id && (
            <div className="rounded-xl bg-amber-50 p-4 space-y-3">
              <p className="font-medium text-stone-700">Votre avis</p>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button key={s} onClick={() => setRating(s)} type="button">
                    <Star
                      className={`h-7 w-7 ${s <= rating ? 'fill-amber-400 text-amber-400' : 'text-stone-300'}`}
                    />
                  </button>
                ))}
              </div>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Commentaire (optionnel)…"
                rows={3}
                className="w-full rounded-xl border border-stone-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-forest-500"
              />
              <div className="flex gap-2">
                <Button
                  size="sm"
                  loading={reviewMutation.isPending}
                  onClick={() => reviewMutation.mutate({ orderId: order.id })}
                >
                  Publier
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setReviewOpen(null)}>
                  Annuler
                </Button>
              </div>
            </div>
          )}
        </Card>
      ))}
    </Container>
  );
}
