'use client';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { ClipboardList, Truck, PackageCheck, Wallet, ShoppingCart, Store, ArrowRight } from 'lucide-react';
import { ordersApi } from '@/lib/api/orders';
import { useCart } from '@/hooks/useCart';
import { StatCard } from './StatCard';
import { StatusPill } from '@/components/ui/StatusPill';
import { Skeleton } from '@/components/ui/Skeleton';
import type { Order } from '@/types';

const SPENT_STATUSES = ['PAYEE', 'EXPEDIEE', 'LIVREE'];
const IN_PROGRESS = ['EN_ATTENTE', 'CONFIRMEE', 'PAYEE', 'EXPEDIEE'];

export function BuyerDashboard() {
  const { data: orders = [], isLoading } = useQuery({ queryKey: ['orders'], queryFn: ordersApi.myOrders });
  const { count, total: cartTotal } = useCart();

  if (isLoading) return <DashboardSkeleton />;

  const inProgress = orders.filter((o) => IN_PROGRESS.includes(o.status)).length;
  const delivered = orders.filter((o) => o.status === 'LIVREE').length;
  const spent = orders.filter((o) => SPENT_STATUSES.includes(o.status)).reduce((s, o) => s + o.total, 0);
  const recent = orders.slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Commandes" value={orders.length} icon={<ClipboardList className="h-5 w-5" />} accent="sky" />
        <StatCard label="En cours" value={inProgress} icon={<Truck className="h-5 w-5" />} accent="gold" />
        <StatCard label="Livrées" value={delivered} icon={<PackageCheck className="h-5 w-5" />} />
        <StatCard label="Total dépensé" value={spent.toLocaleString('fr-FR')} hint="FCFA" icon={<Wallet className="h-5 w-5" />} />
      </div>

      {/* Quick actions */}
      <div className="grid gap-3 sm:grid-cols-2">
        <Link href="/catalogue" className="group flex items-center justify-between rounded-2xl bg-forest-700 p-5 text-white transition-colors hover:bg-forest-800">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15"><Store className="h-5 w-5" /></span>
            <div>
              <p className="font-heading font-bold">Parcourir le catalogue</p>
              <p className="text-xs text-forest-100">Comparez les fournisseurs</p>
            </div>
          </div>
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Link>
        <Link href="/panier" className="group flex items-center justify-between rounded-2xl border border-forest-950/[0.06] bg-white p-5 shadow-card transition-colors hover:border-forest-200">
          <div className="flex items-center gap-3">
            <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
              <ShoppingCart className="h-5 w-5" />
              {count > 0 && <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold-500 px-1 text-[10px] font-bold text-white">{count}</span>}
            </span>
            <div>
              <p className="font-heading font-bold text-forest-950">Mon panier</p>
              <p className="text-xs text-stone-500">{count > 0 ? `${cartTotal.toLocaleString('fr-FR')} FCFA` : 'Vide'}</p>
            </div>
          </div>
          <ArrowRight className="h-5 w-5 text-forest-400 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      {/* Recent orders */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold text-forest-950">Commandes récentes</h2>
          <Link href="/commandes" className="text-sm font-semibold text-forest-700 hover:underline">Tout voir</Link>
        </div>
        {recent.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-forest-950/10 bg-white p-8 text-center text-sm text-stone-500">
            Aucune commande — <Link href="/catalogue" className="font-semibold text-forest-700 hover:underline">commencez vos achats</Link>
          </div>
        ) : (
          <div className="space-y-2">
            {recent.map((o: Order) => (
              <Link key={o.id} href="/commandes" className="flex items-center justify-between rounded-2xl border border-forest-950/[0.06] bg-white p-4 shadow-card transition-colors hover:border-forest-200">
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
