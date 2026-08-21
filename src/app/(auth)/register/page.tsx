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
import type { Role } from '@/types';
import { clsx } from 'clsx';

const ROLES: { value: Role; label: string; description: string; image: string }[] = [
  { value: 'AGRICULTEUR', label: 'Agriculteur', description: 'Je vends mes récoltes', image: '/agriculteur.jpeg' },
  { value: 'GROSSISTE', label: 'Grossiste', description: 'J\'achète en volume', image: '/grossiste.jpeg' },
  { value: 'RESTAURANT', label: 'Restaurant', description: 'Je m\'approvisionne', image: '/restaurant.jpeg' },
  { value: 'SUPERMARCHE', label: 'Supermarché', description: 'Je gère un commerce', image: '/supermarche.jpeg' },
  { value: 'TRANSPORTEUR', label: 'Transporteur', description: 'J\'assure les livraisons', image: '/transport.jpeg' },
];

const schema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(8, 'Au moins 8 caractères'),
  role: z.enum(['AGRICULTEUR', 'GROSSISTE', 'RESTAURANT', 'SUPERMARCHE', 'TRANSPORTEUR', 'ADMIN'] as const),
});

type FormData = z.infer<typeof schema>;

export default function RegisterPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const selectedRole = watch('role');

  async function onSubmit(data: FormData) {
    setServerError('');
    try {
      const res = await authApi.register(data);
      setAuth(res.token, res.user);
      router.push('/dashboard');
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      setServerError(msg ?? 'Une erreur est survenue. Veuillez réessayer.');
    }
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-8">
      <div className="mb-7 flex flex-col items-center gap-3 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-700 shadow-lg">
          <Leaf className="h-7 w-7 text-white" />
        </div>
        <div>
          <h1 className="font-heading text-3xl font-bold text-forest-950">Créer un compte</h1>
          <p className="mt-1.5 text-sm text-stone-500">Rejoignez la chaîne alimentaire africaine</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Role selection */}
        <div className="space-y-2.5">
          <p className="text-sm font-semibold text-stone-700">
            Je suis… <span className="text-gold-500">*</span>
          </p>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {ROLES.map((r) => (
              <button
                key={r.value}
                type="button"
                onClick={() => setValue('role', r.value)}
                className={clsx(
                  'group relative cursor-pointer overflow-hidden rounded-2xl border-2 p-0 transition-all',
                  selectedRole === r.value
                    ? 'border-forest-600 shadow-card-hover'
                    : 'border-transparent shadow-card hover:-translate-y-0.5'
                )}
              >
                <div className="relative h-24 w-full">
                  <Image
                    src={r.image}
                    alt={r.label}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 640px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-forest-950/85 via-forest-950/20 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-2 text-left">
                  <p className="font-heading text-sm font-bold text-white">{r.label}</p>
                  <p className="text-[11px] text-forest-100">{r.description}</p>
                </div>
                {selectedRole === r.value && (
                  <div className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-gold-400 shadow-sm">
                    <svg className="h-3 w-3 text-forest-950" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </button>
            ))}
          </div>
          {errors.role && <p className="text-xs text-red-500">Veuillez choisir un rôle</p>}
        </div>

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
          placeholder="Au moins 8 caractères"
          required
          autoComplete="new-password"
          error={errors.password?.message}
          {...register('password')}
        />

        {serverError && (
          <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{serverError}</p>
        )}

        <Button type="submit" size="lg" loading={isSubmitting} className="w-full">
          Créer mon compte
        </Button>
      </form>

      <p className="mt-4 text-center text-sm text-stone-500">
        Déjà un compte ?{' '}
        <Link href="/login" className="font-medium text-forest-700 hover:underline">
          Se connecter
        </Link>
      </p>
    </div>
  );
}
