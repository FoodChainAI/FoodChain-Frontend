'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Check, ArrowRight } from 'lucide-react';
import { newsletterApi } from '@/lib/api/newsletter';

const schema = z.object({ email: z.string().email('Email invalide') });
type FormData = z.infer<typeof schema>;

export function NewsletterForm() {
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  async function onSubmit(data: FormData) {
    try {
      await newsletterApi.subscribe(data.email);
      setDone(true);
    } catch {
      // Backend is idempotent; still show success to avoid leaking subscriber state.
      setDone(true);
    }
  }

  if (done) {
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-forest-200 bg-forest-50 px-5 py-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest-600 text-white">
          <Check className="h-5 w-5" />
        </span>
        <p className="text-sm font-medium text-forest-800">
          Merci&nbsp;! Vérifiez votre boîte mail pour confirmer votre inscription.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full">
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="email"
            placeholder="Votre adresse email"
            aria-label="Adresse email pour la newsletter"
            className="w-full rounded-xl border border-forest-950/10 bg-white py-3 pl-10 pr-4 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-forest-500"
            {...register('email')}
          />
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-forest-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-800 disabled:opacity-60"
        >
          {isSubmitting ? (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
          ) : (
            <>
              S&apos;abonner
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
      {errors.email && <p className="mt-1.5 text-xs text-red-500">{errors.email.message}</p>}
    </form>
  );
}
