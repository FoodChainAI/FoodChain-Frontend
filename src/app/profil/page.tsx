'use client';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { User, Shield, CheckCircle } from 'lucide-react';
import { Container } from '@/components/layout/Container';

const ROLE_LABELS: Record<string, string> = {
  AGRICULTEUR: 'Agriculteur',
  GROSSISTE: 'Grossiste',
  RESTAURANT: 'Restaurant',
  SUPERMARCHE: 'Supermarché',
  TRANSPORTEUR: 'Transporteur',
  ADMIN: 'Administrateur',
};

export default function ProfilPage() {
  const { user, clearAuth, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) router.push('/login');
  }, [isAuthenticated, router]);

  if (!user) return null;

  return (
    <Container className="space-y-4">
      <h1 className="font-heading text-2xl font-bold text-forest-950">Mon profil</h1>

      {/* Header card with gradient banner */}
      <div className="overflow-hidden rounded-2xl border border-forest-950/[0.06] bg-white shadow-card">
        <div className="grain mesh-forest h-20" />
        <div className="flex items-end gap-4 px-5 pb-5">
          <div className="-mt-8 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-4 border-white bg-forest-100 shadow-sm">
            <User className="h-8 w-8 text-forest-700" />
          </div>
          <div className="min-w-0 flex-1 pb-1">
            <p className="truncate font-heading font-bold text-forest-950">{user.email}</p>
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <Badge variant="green">{ROLE_LABELS[user.role] ?? user.role}</Badge>
              {user.verified && (
                <Badge variant="blue">
                  <CheckCircle className="h-3 w-3" />
                  Vérifié
                </Badge>
              )}
            </div>
          </div>
        </div>
      </div>

      <Card>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-stone-500">
            <Shield className="h-4 w-4 text-forest-500" />
            <span>Membre depuis le {new Date(user.createdAt).toLocaleDateString('fr-FR')}</span>
          </div>
          <p className="font-mono text-xs text-stone-400">ID: {user.id}</p>
        </div>
      </Card>

      <Button variant="danger" size="lg" className="w-full" onClick={() => { clearAuth(); router.push('/'); }}>
        Se déconnecter
      </Button>
    </Container>
  );
}
