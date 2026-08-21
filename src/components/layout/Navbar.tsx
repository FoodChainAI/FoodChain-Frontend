'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ShoppingCart,
  Store,
  ClipboardList,
  LogOut,
  User,
  Leaf,
  Package,
  LayoutDashboard,
  Map,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useCart } from '@/hooks/useCart';
import { NetworkBadge } from './OfflineIndicator';
import { clsx } from 'clsx';

interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

export function Navbar() {
  const { user, isAuthenticated, clearAuth } = useAuth();
  const { count } = useCart();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const isSeller = user?.role === 'AGRICULTEUR';
  const isBuyer = ['RESTAURANT', 'GROSSISTE', 'SUPERMARCHE'].includes(user?.role ?? '');
  const onLanding = pathname === '/';

  // Close the drawer whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll while the drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  function logout() {
    clearAuth();
    setOpen(false);
    router.push('/login');
  }

  const items: NavItem[] = [
    { href: '/dashboard', label: 'Tableau de bord', icon: <LayoutDashboard className="h-5 w-5" /> },
    { href: '/catalogue', label: 'Catalogue', icon: <Store className="h-5 w-5" /> },
    { href: '/carte', label: 'Carte', icon: <Map className="h-5 w-5" /> },
    ...(isBuyer
      ? [{ href: '/panier', label: 'Panier', icon: <ShoppingCart className="h-5 w-5" />, badge: count }]
      : []),
    {
      href: isSeller ? '/vendeur/commandes' : '/commandes',
      label: isSeller ? 'Commandes reçues' : 'Mes commandes',
      icon: <ClipboardList className="h-5 w-5" />,
    },
    ...(isSeller ? [{ href: '/vendeur/offres', label: 'Mes offres', icon: <Package className="h-5 w-5" /> }] : []),
    { href: '/profil', label: 'Profil', icon: <User className="h-5 w-5" /> },
  ];

  return (
    <>
      {/* Top bar */}
      <header
        className={clsx(
          'sticky top-0 z-40 transition-colors',
          onLanding && !isAuthenticated
            ? 'bg-transparent'
            : 'border-b border-forest-950/[0.06] bg-canvas/85 backdrop-blur-md'
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            {isAuthenticated && (
              <button
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
                aria-expanded={open}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-forest-800 transition-colors hover:bg-forest-50"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            )}
            <Link href={isAuthenticated ? '/dashboard' : '/'} className="group flex items-center gap-2.5">
              <div
                className={clsx(
                  'flex h-9 w-9 items-center justify-center rounded-xl shadow-sm transition-transform group-hover:scale-105',
                  onLanding && !isAuthenticated ? 'bg-white/15 ring-1 ring-white/25 backdrop-blur' : 'bg-forest-700'
                )}
              >
                <Leaf className="h-5 w-5 text-white" />
              </div>
              <span
                className={clsx(
                  'font-heading text-lg font-bold tracking-tight',
                  onLanding && !isAuthenticated ? 'text-white' : 'text-forest-900'
                )}
              >
                FoodChain<span className="text-gold-500"> AI</span>
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            {isAuthenticated ? (
              <NetworkBadge />
            ) : (
              <>
                <Link
                  href="/login"
                  className={clsx(
                    'rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors',
                    onLanding ? 'text-white/90 hover:text-white' : 'text-forest-700 hover:bg-forest-50'
                  )}
                >
                  Connexion
                </Link>
                <Link
                  href="/register"
                  className="rounded-xl bg-gold-400 px-4 py-2 text-sm font-semibold text-forest-950 shadow-sm transition-all hover:bg-gold-300 hover:shadow-glow-gold active:scale-95"
                >
                  S&apos;inscrire
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Sidebar drawer (authenticated only) */}
      {isAuthenticated && (
        <>
          {/* Backdrop */}
          <div
            onClick={() => setOpen(false)}
            className={clsx(
              'fixed inset-0 z-40 bg-forest-950/40 backdrop-blur-sm transition-opacity duration-300',
              open ? 'opacity-100' : 'pointer-events-none opacity-0'
            )}
          />

          {/* Drawer */}
          <aside
            className={clsx(
              'fixed left-0 top-0 z-50 flex h-full w-[280px] max-w-[82vw] flex-col bg-white shadow-2xl transition-transform duration-300 ease-out',
              open ? 'translate-x-0' : '-translate-x-full'
            )}
          >
            {/* Drawer header */}
            <div className="flex items-center justify-between border-b border-forest-950/[0.06] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest-700">
                  <Leaf className="h-5 w-5 text-white" />
                </div>
                <span className="font-heading text-lg font-bold text-forest-900">
                  FoodChain<span className="text-gold-500"> AI</span>
                </span>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Fermer le menu"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* User chip */}
            {user && (
              <div className="flex items-center gap-3 border-b border-forest-950/[0.06] px-5 py-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-100">
                  <User className="h-5 w-5 text-forest-700" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-forest-950">{user.email}</p>
                  <p className="text-xs capitalize text-stone-500">{user.role.toLowerCase()}</p>
                </div>
              </div>
            )}

            {/* Nav links */}
            <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
              {items.map((item) => {
                const active =
                  item.href === '/dashboard'
                    ? pathname === '/dashboard'
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={clsx(
                      'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                      active
                        ? 'bg-forest-700 text-white'
                        : 'text-stone-600 hover:bg-forest-50 hover:text-forest-800'
                    )}
                  >
                    <span className="relative">
                      {item.icon}
                      {item.badge !== undefined && item.badge > 0 && (
                        <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold-500 px-1 text-[10px] font-bold text-white">
                          {item.badge > 9 ? '9+' : item.badge}
                        </span>
                      )}
                    </span>
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Logout */}
            <div className="border-t border-forest-950/[0.06] p-3">
              <button
                onClick={logout}
                className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
              >
                <LogOut className="h-5 w-5" />
                Déconnexion
              </button>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
