'use client';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { Boxes, Store, ShieldCheck, ArrowRight } from 'lucide-react';
import { productsApi } from '@/lib/api/products';
import { offersApi } from '@/lib/api/offers';
import { StatCard } from './StatCard';
import { Skeleton } from '@/components/ui/Skeleton';

export function AdminDashboard() {
  const { data: products = [], isLoading: lp } = useQuery({ queryKey: ['products'], queryFn: productsApi.list });
  const { data: offers = [], isLoading: lo } = useQuery({ queryKey: ['offers-all'], queryFn: () => offersApi.search({}) });

  if (lp || lo) {
    return (
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {[1, 2, 3].map((i) => <Skeleton key={i} className="h-24 rounded-2xl" />)}
      </div>
    );
  }

  const verifiedSellers = new Set(offers.filter((o) => o.sellerVerified).map((o) => o.sellerId)).size;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        <StatCard label="Produits référencés" value={products.length} icon={<Boxes className="h-5 w-5" />} />
        <StatCard label="Offres actives" value={offers.length} icon={<Store className="h-5 w-5" />} accent="sky" />
        <StatCard label="Vendeurs vérifiés" value={verifiedSellers} icon={<ShieldCheck className="h-5 w-5" />} accent="gold" />
      </div>

      <Link href="/catalogue" className="group flex items-center justify-between rounded-2xl bg-forest-700 p-5 text-white transition-colors hover:bg-forest-800">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15"><Boxes className="h-5 w-5" /></span>
          <div>
            <p className="font-heading font-bold">Gérer le catalogue</p>
            <p className="text-xs text-forest-100">Produits de référence & offres</p>
          </div>
        </div>
        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}
