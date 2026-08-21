'use client';
import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { Plus, Package, AlertTriangle } from 'lucide-react';
import { offersApi } from '@/lib/api/offers';
import { productsApi } from '@/lib/api/products';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Skeleton } from '@/components/ui/Skeleton';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from '@/lib/toast';
import { Container } from '@/components/layout/Container';

const newOfferSchema = z.object({
  productId: z.string().min(1, 'Choisir un produit'),
  quantity: z.coerce.number().positive('Quantité positive requise'),
  price: z.coerce.number().positive('Prix positif requis'),
  location: z.string().min(2, 'Localisation requise'),
});

type NewOfferForm = z.infer<typeof newOfferSchema>;

export default function MesOffresPage() {
  const qc = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [editStockId, setEditStockId] = useState<string | null>(null);
  const [newStock, setNewStock] = useState('');

  const { data: offers = [], isLoading } = useQuery({
    queryKey: ['offers-mine'],
    queryFn: offersApi.mine,
  });

  const { data: products = [] } = useQuery({
    queryKey: ['products'],
    queryFn: productsApi.list,
  });

  const createMutation = useMutation({
    mutationFn: offersApi.create,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['offers-mine'] });
      setShowForm(false);
      reset();
      toast.success('Offre publiée !');
    },
    onError: () => toast.error('Erreur lors de la publication'),
  });

  const stockMutation = useMutation({
    mutationFn: ({ id, quantity }: { id: string; quantity: number }) =>
      offersApi.updateStock(id, quantity),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['offers-mine'] });
      setEditStockId(null);
      toast.success('Stock mis à jour');
    },
    onError: () => toast.error('Erreur lors de la mise à jour'),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewOfferForm>({ resolver: zodResolver(newOfferSchema) });

  function onSubmit(data: NewOfferForm) {
    createMutation.mutate(data);
  }

  return (
    <Container className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="font-heading text-2xl font-bold text-forest-950">Mes offres</h1>
        <Button size="sm" onClick={() => setShowForm(!showForm)}>
          <Plus className="h-4 w-4" />
          Publier
        </Button>
      </div>

      {/* Nouvelle offre */}
      {showForm && (
        <Card className="border-2 border-forest-200 bg-forest-50/50">
          <h2 className="mb-4 font-semibold text-stone-800">Déclarer une récolte</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-stone-700">
                Produit <span className="text-amber-500">*</span>
              </label>
              <select
                {...register('productId')}
                className="w-full rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-forest-500"
              >
                <option value="">-- Choisir un produit --</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.category}) — {p.unit}
                  </option>
                ))}
              </select>
              {errors.productId && <p className="text-xs text-red-500">{errors.productId.message}</p>}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Quantité"
                type="number"
                step="0.01"
                placeholder="ex: 500"
                required
                error={errors.quantity?.message}
                {...register('quantity')}
              />
              <Input
                label="Prix (FCFA)"
                type="number"
                step="0.01"
                placeholder="ex: 300"
                required
                error={errors.price?.message}
                {...register('price')}
              />
            </div>
            <Input
              label="Localisation"
              placeholder="ex: Abidjan, Côte d'Ivoire"
              required
              error={errors.location?.message}
              {...register('location')}
            />
            <div className="flex gap-2">
              <Button type="submit" loading={createMutation.isPending} className="flex-1">
                Publier l&apos;offre
              </Button>
              <Button variant="ghost" onClick={() => { setShowForm(false); reset(); }}>
                Annuler
              </Button>
            </div>
          </form>
        </Card>
      )}

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2].map((i) => <Skeleton key={i} className="h-24 rounded-2xl" />)}
        </div>
      ) : offers.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Package className="h-12 w-12 text-stone-300" />
          <p className="mt-3 font-semibold text-stone-700">Aucune offre publiée</p>
          <p className="mt-1 text-sm text-stone-400">Déclarez votre première récolte</p>
        </div>
      ) : (
        <div className="space-y-3">
          {offers.map((offer) => (
            <Card key={offer.id} className="space-y-2">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-stone-800">{offer.product.name}</p>
                  <p className="text-xs text-stone-500">{offer.location}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  {offer.available ? (
                    <Badge variant="green">Disponible</Badge>
                  ) : (
                    <Badge variant="red">
                      <AlertTriangle className="h-3 w-3" /> Épuisé
                    </Badge>
                  )}
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-stone-600">
                  Stock : <strong>{offer.quantity} {offer.product.unit}</strong>
                </span>
                <span className="font-bold text-forest-700">
                  {offer.price.toLocaleString('fr-FR')} FCFA/{offer.product.unit}
                </span>
              </div>
              {editStockId === offer.id ? (
                <div className="flex gap-2 pt-1">
                  <input
                    type="number"
                    value={newStock}
                    onChange={(e) => setNewStock(e.target.value)}
                    className="flex-1 rounded-xl border border-stone-200 px-3 py-2 text-sm"
                    placeholder="Nouvelle quantité"
                  />
                  <Button
                    size="sm"
                    loading={stockMutation.isPending}
                    onClick={() => stockMutation.mutate({ id: offer.id, quantity: Number(newStock) })}
                  >
                    OK
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setEditStockId(null)}>
                    ✕
                  </Button>
                </div>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => { setEditStockId(offer.id); setNewStock(String(offer.quantity)); }}
                >
                  Modifier le stock
                </Button>
              )}
            </Card>
          ))}
        </div>
      )}
    </Container>
  );
}
