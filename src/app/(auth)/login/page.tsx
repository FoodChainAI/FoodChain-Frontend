'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Leaf } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/lib/auth/authStore';
import { authApi } from '@/lib/api/auth';
import { useState } from 'react';

const schema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(1, 'Mot de passe requis'),
});

type FormData = z.infer<typeof schema>;

export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  async function onSubmit(data: FormData) {
    setServerError('');
    try {
      const res = await authApi.login(data);
      setAuth(res.token, res.user);
      router.push('/dashboard');
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      setServerError(msg ?? 'Email ou mot de passe incorrect.');
    }
  }

  return (
    <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
      {/* Brand panel (desktop) */}
      <div className="relative hidden overflow-hidden lg:block">
        <Image src="/agriculteur2.jpeg" alt="" fill className="object-cover" sizes="50vw" priority />
        <div className="grain absolute inset-0 mesh-forest opacity-90" />
        <div className="relative z-10 flex h-full flex-col justify-between p-12 text-white">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25 backdrop-blur">
              <Leaf className="h-5 w-5" />
            </div>
            <span className="font-heading text-lg font-bold">FoodChain<span className="text-gold-400"> AI</span></span>
          </div>
          <div>
            <h2 className="font-heading text-4xl font-extrabold leading-tight">
              De la récolte à la table, <span className="text-gradient-gold">sans une perte.</span>
            </h2>
            <p className="mt-4 max-w-md text-forest-100">
              Reprenez la main sur vos stocks, vos commandes et vos paiements — même en connexion limitée.
            </p>
          </div>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm space-y-6">
          <div className="flex flex-col items-center gap-3 lg:hidden">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-700 shadow-lg">
              <Leaf className="h-7 w-7 text-white" />
            </div>
          </div>
          <div className="text-center lg:text-left">
            <h1 className="font-heading text-3xl font-bold text-forest-950">Bon retour 👋</h1>
            <p className="mt-1.5 text-sm text-stone-500">Connectez-vous à votre compte FoodChain AI</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="vous@exemple.com"
            required
            autoComplete="email"
            error={errors.email?.message}
            {...register('email')}
          />
          <Input
            label="Mot de passe"
            type="password"
            placeholder="••••••••"
            required
            autoComplete="current-password"
            error={errors.password?.message}
            {...register('password')}
          />

          {serverError && (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{serverError}</p>
          )}

          <Button type="submit" size="lg" loading={isSubmitting} className="w-full">
            Se connecter
          </Button>
        </form>

          <p className="text-center text-sm text-stone-500 lg:text-left">
            Pas encore de compte ?{' '}
            <Link href="/register" className="font-semibold text-forest-700 hover:underline">
              S&apos;inscrire
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
