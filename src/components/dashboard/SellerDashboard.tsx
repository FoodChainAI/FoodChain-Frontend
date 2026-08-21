'use client';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { Package, PackageCheck, ClipboardList, Clock, Coins, Plus, ArrowRight } from 'lucide-react';
import { offersApi } from '@/lib/api/offers';
import { ordersApi } from '@/lib/api/orders';
import { StatCard } from './StatCard';
import { StatusPill } from '@/components/ui/StatusPill';
import { Skeleton } from '@/components/ui/Skeleton';
import type { Order } from '@/types';

const EARNING_STATUSES = ['PAYEE', 'EXPEDIEE', 'LIVREE'];
const ACTIONABLE = ['EN_ATTENTE', 'PAYEE', 'EXPEDIEE'];

export function SellerDashboard() {
  const { data: offers = [], isLoading: lo } = useQuery({ queryKey: ['offers-mine'], queryFn: offersApi.mine });
  const { data: orders = [], isLoading: lc } = useQuery({ queryKey: ['orders-received'], queryFn: ordersApi.received });

  if (lo || lc) return <DashboardSkeleton />;

  const available = offers.filter((o) => o.available).length;
  const toConfirm = orders.filter((o) => o.status === 'EN_ATTENTE').length;
  const revenue = orders
    .filter((o) => EARNING_STATUSES.includes(o.status))
    .reduce((sum, o) => sum + o.total, 0);
  const actionable = orders.filter((o) => ACTIONABLE.includes(o.status)).slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Offres publiées" value={offers.length} icon={<Package className="h-5 w-5" />} hint={`${available} disponibles`} />
        <StatCard label="Commandes reçues" value={orders.length} icon={<ClipboardList className="h-5 w-5" />} accent="sky" />
        <StatCard label="À confirmer" value={toConfirm} icon={<Clock className="h-5 w-5" />} accent="gold" />
        <StatCard label="Chiffre d'affaires" value={`${revenue.toLocaleString('fr-FR')}`} hint="FCFA (payées)" icon={<Coins className="h-5 w-5" />} />
      </div>

      {/* Quick actions */}
      <div className="grid gap-3 sm:grid-cols-2">
        <Link href="/vendeur/offres" className="group flex items-center justify-between rounded-2xl bg-forest-700 p-5 text-white transition-colors hover:bg-forest-800">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15"><Plus className="h-5 w-5" /></span>
            <div>
              <p className="font-heading font-bold">Publier une offre</p>
              <p className="text-xs text-forest-100">Déclarez une nouvelle récolte</p>
            </div>
          </div>
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Link>
        <Link href="/vendeur/commandes" className="group flex items-center justify-between rounded-2xl border border-forest-950/[0.06] bg-white p-5 shadow-card transition-colors hover:border-forest-200">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-50 text-forest-700"><PackageCheck className="h-5 w-5" /></span>
            <div>
              <p className="font-heading font-bold text-forest-950">Gérer les commandes</p>
              <p className="text-xs text-stone-500">Confirmer, expédier, livrer</p>
            </div>
          </div>
          <ArrowRight className="h-5 w-5 text-forest-400 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      {/* Orders to handle */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold text-forest-950">Commandes à traiter</h2>
          <Link href="/vendeur/commandes" className="text-sm font-semibold text-forest-700 hover:underline">Tout voir</Link>
        </div>
        {actionable.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-forest-950/10 bg-white p-8 text-center text-sm text-stone-500">
            Rien à traiter pour le moment 🎉
          </div>
        ) : (
          <div className="space-y-2">
            {actionable.map((o: Order) => (
              <Link key={o.id} href="/vendeur/commandes" className="flex items-center justify-between rounded-2xl border border-forest-950/[0.06] bg-white p-4 shadow-card transition-colors hover:border-forest-200">
                <div>
                  <p className="font-mono text-xs text-stone-400">#{o.id.slice(0, 8)}</p>
                  <p className="text-sm font-semibold text-forest-950">{o.total.toLocaleString('fr-FR')} FCFA</p>
                </div>
                <StatusPill status={o.status} />
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-24 rounded-2xl" />)}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {[1, 2].map((i) => <Skeleton key={i} className="h-20 rounded-2xl" />)}
      </div>
      <Skeleton className="h-40 rounded-2xl" />
    </div>
  );
}
