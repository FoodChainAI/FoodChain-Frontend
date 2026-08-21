'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShoppingCart, Trash2, Plus, Minus, CreditCard, Truck } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ordersApi } from '@/lib/api/orders';
import { paymentsApi } from '@/lib/api/payments';
import { enqueueAction } from '@/lib/offline/idb';
import { useNetworkStatus } from '@/hooks/useNetworkStatus';
import { toast } from '@/lib/toast';
import { Container } from '@/components/layout/Container';
import type { PaymentMethod } from '@/types';

export default function PanierPage() {
  const { items, total, updateQuantity, removeItem, clear } = useCart();
  const [method, setMethod] = useState<PaymentMethod>('A_LA_LIVRAISON');
  const [loading, setLoading] = useState(false);
  const isOnline = useNetworkStatus();
  const router = useRouter();

  async function commander() {
    if (items.length === 0) return;
    setLoading(true);
    try {
      const payload = {
        lines: items.map((i) => ({ offerId: i.offerId, quantity: i.quantity })),
      };

      if (!isOnline) {
        await enqueueAction({ type: 'CREATE_ORDER', payload });
        toast.success('Commande enregistrée — sera envoyée à la reconnexion');
        await clear();
        return;
      }

      const order = await ordersApi.create(payload);

      if (method === 'MOBILE_MONEY') {
        await paymentsApi.initiate(order.id, method);
        toast.success('Paiement Mobile Money initié');
      } else {
        toast.success('Commande créée — paiement à la livraison');
      }

      await clear();
      router.push('/commandes');
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      toast.error(msg ?? 'Erreur lors de la commande');
    } finally {
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <Container>
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-forest-50">
            <ShoppingCart className="h-7 w-7 text-forest-400" />
          </div>
          <p className="mt-4 font-heading font-semibold text-forest-950">Votre panier est vide</p>
          <p className="mt-1 text-sm text-stone-400">Ajoutez des offres depuis le catalogue</p>
          <Button variant="primary" size="md" className="mt-6" onClick={() => router.push('/catalogue')}>
            Parcourir le catalogue
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <Container className="space-y-4">
      <h1 className="font-heading text-2xl font-bold text-forest-950">Mon panier</h1>

      <div className="space-y-3">
        {items.map((item) => (
          <Card key={item.offerId} className="flex gap-3">
            <div className="flex-1">
              <p className="font-semibold text-stone-800">{item.offer.product.name}</p>
              <p className="text-xs text-stone-500">{item.offer.location}</p>
              <p className="mt-1 text-sm font-bold text-forest-700">
                {(item.offer.price * item.quantity).toLocaleString('fr-FR')} FCFA
              </p>
              <p className="text-xs text-stone-400">
                {item.offer.price.toLocaleString('fr-FR')} / {item.offer.product.unit}
              </p>
            </div>
            <div className="flex flex-col items-end justify-between">
              <button
                onClick={() => removeItem(item.offerId)}
                className="text-stone-300 hover:text-red-500 transition-colors"
              >
                <Trash2 className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(item.offerId, item.quantity - 1)}
                  className="flex h-7 w-7 items-center justify-center rounded-lg bg-stone-100 hover:bg-stone-200"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[2ch] text-center text-sm font-semibold">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.offerId, item.quantity + 1)}
                  className="flex h-7 w-7 items-center justify-center rounded-lg bg-stone-100 hover:bg-stone-200"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Payment method */}
      <Card>
        <p className="mb-3 font-semibold text-stone-700">Mode de paiement</p>
        <div className="space-y-2">
          {[
            { value: 'A_LA_LIVRAISON' as PaymentMethod, label: 'À la livraison', icon: Truck },
            { value: 'MOBILE_MONEY' as PaymentMethod, label: 'Mobile Money', icon: CreditCard },
          ].map(({ value, label, icon: Icon }) => (
            <label
              key={value}
              className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 p-3 transition-colors ${
                method === value ? 'border-forest-600 bg-forest-50' : 'border-stone-200'
              }`}
            >
              <input
                type="radio"
                value={value}
                checked={method === value}
                onChange={() => setMethod(value)}
                className="sr-only"
              />
              <Icon className="h-5 w-5 text-forest-700" />
              <span className="font-medium text-stone-700">{label}</span>
            </label>
          ))}
        </div>
      </Card>

      {/* Total */}
      <Card>
        <div className="flex items-center justify-between">
          <span className="font-semibold text-stone-700">Total</span>
          <span className="text-2xl font-bold text-forest-700">
            {total.toLocaleString('fr-FR')} FCFA
          </span>
        </div>
        {!isOnline && (
          <p className="mt-2 text-xs text-amber-600">
            Hors-ligne — la commande sera synchronisée à la reconnexion
          </p>
        )}
        <Button
          size="lg"
          loading={loading}
          onClick={commander}
          className="mt-4 w-full"
        >
          Commander · {items.length} article{items.length > 1 ? 's' : ''}
        </Button>
      </Card>
    </Container>
  );
}
