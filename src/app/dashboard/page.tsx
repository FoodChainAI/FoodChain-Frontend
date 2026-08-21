'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Truck } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { Container } from '@/components/layout/Container';
import { SellerDashboard } from '@/components/dashboard/SellerDashboard';
import { BuyerDashboard } from '@/components/dashboard/BuyerDashboard';
import { AdminDashboard } from '@/components/dashboard/AdminDashboard';

const ROLE_LABELS: Record<string, string> = {
  AGRICULTEUR: 'Agriculteur',
  GROSSISTE: 'Grossiste',
  RESTAURANT: 'Restaurant',
  SUPERMARCHE: 'Supermarché',
  TRANSPORTEUR: 'Transporteur',
  ADMIN: 'Administrateur',
};

export default function DashboardPage() {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated === false && !user) {
      // hydrate() runs in useAuth; give it a tick before redirecting
      const t = setTimeout(() => {
        if (!localStorage.getItem('fc_token')) router.push('/login');
      }, 50);
      return () => clearTimeout(t);
    }
  }, [isAuthenticated, user, router]);

  if (!user) return null;

  const isSeller = user.role === 'AGRICULTEUR';
  const isBuyer = ['RESTAURANT', 'GROSSISTE', 'SUPERMARCHE'].includes(user.role);
  const isAdmin = user.role === 'ADMIN';
  const isTransporter = user.role === 'TRANSPORTEUR';

  const firstName = user.email.split('@')[0];

  return (
    <Container className="space-y-6">
      <div>
        <p className="text-sm text-stone-500">{ROLE_LABELS[user.role] ?? user.role}</p>
        <h1 className="font-heading text-2xl font-bold text-forest-950">
          Bonjour, <span className="capitalize">{firstName}</span> 👋
        </h1>
      </div>

      {isSeller && <SellerDashboard />}
      {isBuyer && <BuyerDashboard />}
      {isAdmin && <AdminDashboard />}
      {isTransporter && (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-forest-950/10 bg-white p-12 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-50">
            <Truck className="h-7 w-7 text-forest-400" />
          </div>
          <p className="mt-4 font-heading font-semibold text-forest-950">Espace transporteur</p>
          <p className="mt-1 max-w-xs text-sm text-stone-500">
            La gestion des livraisons arrive en Phase 2. Merci de votre patience.
          </p>
        </div>
      )}
    </Container>
  );
}
