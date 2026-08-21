'use client';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, SlidersHorizontal } from 'lucide-react';
import { offersApi } from '@/lib/api/offers';
import { OfferCard } from '@/components/catalog/OfferCard';
import { OfferCardSkeleton } from '@/components/ui/Skeleton';
import { useAuth } from '@/hooks/useAuth';
import { useCart } from '@/hooks/useCart';
import { cacheOffers, getCachedOffers } from '@/lib/offline/idb';
import { useNetworkStatus } from '@/hooks/useNetworkStatus';
import type { Offer } from '@/types';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/layout/Container';
import { toast } from '@/lib/toast';

const CATEGORIES = ['Céréales', 'Légumes', 'Fruits', 'Tubercules', 'Volaille', 'Légumineuses'];

export default function CataloguePage() {
  const { user } = useAuth();
  const { addItem } = useCart();
  const isOnline = useNetworkStatus();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const isBuyer = ['RESTAURANT', 'GROSSISTE', 'SUPERMARCHE'].includes(user?.role ?? '');

  const { data: offers = [], isLoading } = useQuery({
    queryKey: ['offers', category],
    queryFn: async () => {
      if (!isOnline) {
        return getCachedOffers();
      }
      const data = await offersApi.search({ category: category || undefined, available: true });
      await cacheOffers(data);
      return data;
    },
    staleTime: 5 * 60 * 1000,
  });

  const filtered = offers.filter((o) =>
    search === '' ||
    o.product.name.toLowerCase().includes(search.toLowerCase()) ||
    o.location.toLowerCase().includes(search.toLowerCase())
  );

  async function handleAddToCart(offer: Offer) {
    await addItem(offer, 1);
    toast.success(`${offer.product.name} ajouté au panier`);
  }

  return (
    <Container className="space-y-4">
      <div className="pt-1">
        <h1 className="font-heading text-2xl font-bold text-forest-950">Catalogue</h1>
        <p className="mt-0.5 text-sm text-stone-500">
          Comparez les fournisseurs et composez votre panier
        </p>
      </div>
      <div className="sticky top-16 z-30 -mx-4 bg-canvas/90 px-4 py-3 backdrop-blur">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher un produit, lieu…"
              className="w-full rounded-xl border border-forest-950/10 bg-white py-2.5 pl-9 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-forest-500"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-forest-950/10 bg-white px-3 text-sm text-stone-600 transition-colors hover:border-forest-300"
          >
            <SlidersHorizontal className="h-4 w-4" />
          </button>
        </div>

        {showFilters && (
          <div className="mt-2 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            <button
              onClick={() => setCategory('')}
              className={`shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                category === '' ? 'bg-forest-700 text-white' : 'border border-forest-950/10 bg-white text-stone-600 hover:border-forest-300'
              }`}
            >
              Tout
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat === category ? '' : cat)}
                className={`shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  category === cat ? 'bg-forest-700 text-white' : 'border border-forest-950/10 bg-white text-stone-600 hover:border-forest-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {!isOnline && (
        <div className="rounded-xl bg-gold-50 px-4 py-3 text-sm text-gold-700 ring-1 ring-gold-200">
          Données du cache — reconnectez-vous pour les dernières offres
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => <OfferCardSkeleton key={i} />)
          : filtered.map((offer) => (
              <OfferCard
                key={offer.id}
                offer={offer}
                isBuyer={isBuyer}
                onAddToCart={handleAddToCart}
              />
            ))}
      </div>

      {!isLoading && filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-forest-50">
            <Search className="h-7 w-7 text-forest-400" />
          </div>
          <p className="mt-4 font-heading font-semibold text-forest-950">Aucune offre trouvée</p>
          <p className="mt-1 text-sm text-stone-400">Modifiez vos filtres ou revenez plus tard</p>
          {category && (
            <Button variant="ghost" size="sm" className="mt-4" onClick={() => setCategory('')}>
              Effacer le filtre
            </Button>
          )}
        </div>
      )}
    </Container>
  );
}
