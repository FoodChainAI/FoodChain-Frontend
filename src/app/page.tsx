import Link from 'next/link';
import Image from 'next/image';
import { InstallButton } from '@/components/layout/InstallButton';
import { NewsletterForm } from '@/components/marketing/NewsletterForm';
import {
  ArrowRight,
  ShieldCheck,
  WifiOff,
  Zap,
  TrendingUp,
  Wheat,
  Carrot,
  Apple,
  Search,
  Star,
  Truck,
  Quote,
} from 'lucide-react';

const STATS = [
  { value: '30%', label: 'de pertes en moins' },
  { value: '5', label: "types d'acteurs connectés" },
  { value: '3G', label: 'suffit — mode hors-ligne' },
  { value: '100%', label: 'paiements tracés' },
];

const CATEGORIES = [
  { label: 'Céréales', icon: Wheat, image: '/agriculteur1.jpeg' },
  { label: 'Légumes', icon: Carrot, image: '/grossiste1.jpeg' },
  { label: 'Fruits', icon: Apple, image: '/supermarche2.jpeg' },
  { label: 'Tubercules', icon: Wheat, image: '/agriculteur2.jpeg' },
];

const FEATURES = [
  {
    icon: Zap,
    title: 'Commandes en un geste',
    desc: 'Parcourez les offres, comparez les fournisseurs et payez via Mobile Money ou à la livraison.',
  },
  {
    icon: WifiOff,
    title: 'Pensé pour le hors-ligne',
    desc: 'Le catalogue reste consultable sans réseau. Vos paniers et commandes se synchronisent au retour.',
  },
  {
    icon: ShieldCheck,
    title: 'Vendeurs vérifiés',
    desc: 'Un badge de confiance distingue les agriculteurs contrôlés par notre équipe.',
  },
  {
    icon: TrendingUp,
    title: 'Prix transparents',
    desc: 'Des estimations honnêtes basées sur les tendances du marché, clairement signalées.',
  },
];

const ROLES = [
  { label: 'Agriculteurs', image: '/agriculteur.jpeg', desc: 'Vendez vos récoltes directement' },
  { label: 'Grossistes', image: '/grossiste.jpeg', desc: 'Achetez en volume au juste prix' },
  { label: 'Restaurants', image: '/restaurant.jpeg', desc: 'Approvisionnez-vous en un clic' },
  { label: 'Supermarchés', image: '/supermarche1.jpeg', desc: 'Sécurisez vos stocks' },
];

const TESTIMONIALS = [
  {
    quote: "J'écoule ma récolte en quelques heures au lieu de la voir pourrir. FoodChain a changé ma saison.",
    name: 'Aminata K.',
    role: 'Agricultrice, Yamoussoukro',
    image: '/agriculteur1.jpeg',
  },
  {
    quote: 'Je compare les fournisseurs et commande depuis mon téléphone, même quand le réseau est faible.',
    name: 'Kwame O.',
    role: 'Restaurateur, Abidjan',
    image: '/restaurant.jpeg',
  },
  {
    quote: 'Les paiements Mobile Money tracés m’ont fait gagner la confiance de mes acheteurs.',
    name: 'Fatou D.',
    role: 'Grossiste, Bouaké',
    image: '/grossiste1.jpeg',
  },
];

const STEPS = [
  { n: '01', title: 'Créez votre compte', desc: 'Choisissez votre rôle en 30 secondes.' },
  { n: '02', title: 'Publiez ou commandez', desc: 'Récoltes en vente, ou panier multi-lots.' },
  { n: '03', title: 'Payez & suivez', desc: 'Mobile Money ou à la livraison, statut en direct.' },
];

export default function LandingPage() {
  return (
    <div className="overflow-x-hidden">
      {/* ─── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative -mt-16 grain mesh-forest overflow-hidden pt-16">
        <div className="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-medium text-forest-100 backdrop-blur">
              <span className="flex h-2 w-2 rounded-full bg-gold-400" />
              La place de marché agroalimentaire africaine
            </div>
            <h1 className="animate-fade-up delay-1 font-heading text-4xl font-extrabold leading-[1.05] text-white sm:text-6xl">
              De la récolte à la table,
              <br />
              <span className="text-gradient-gold">sans une perte.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl animate-fade-up delay-2 text-lg leading-relaxed text-forest-100">
              FoodChain AI connecte producteurs et acheteurs, fluidifie les commandes et
              sécurise les paiements — même avec une connexion limitée.
            </p>

            {/* Search-as-CTA */}
            <div className="mx-auto mt-8 flex max-w-lg animate-fade-up delay-3 items-center gap-2 rounded-2xl border border-white/15 bg-white/95 p-2 shadow-2xl backdrop-blur">
              <div className="flex flex-1 items-center gap-2 pl-3">
                <Search className="h-5 w-5 shrink-0 text-stone-400" />
                <span className="truncate text-sm text-stone-400">Maïs, tomates, Abidjan…</span>
              </div>
              <Link
                href="/catalogue"
                className="flex shrink-0 items-center gap-1.5 rounded-xl bg-forest-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-800"
              >
                Explorer
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-5 flex animate-fade-up delay-4 flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-forest-100">
              <Link href="/register" className="font-semibold text-gold-300 hover:text-gold-200">
                Vendre mes récoltes →
              </Link>
              <span className="hidden sm:inline text-white/30">•</span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-forest-300" />
                Inscription gratuite
              </span>
            </div>
          </div>

          {/* Stats strip */}
          <div className="mx-auto mt-16 grid max-w-4xl animate-fade-up grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="bg-forest-950/30 px-5 py-6 text-center">
                <p className="font-heading text-3xl font-extrabold text-white">{s.value}</p>
                <p className="mt-1 text-xs text-forest-200">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom curve */}
        <div className="relative z-10 h-12 bg-canvas [clip-path:ellipse(75%_100%_at_50%_100%)]" />
      </section>

      {/* ─── CATEGORIES ───────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="font-heading text-sm font-semibold uppercase tracking-wide text-forest-600">
              Catalogue
            </p>
            <h2 className="mt-1 font-heading text-3xl font-bold text-forest-950">
              Explorez par catégorie
            </h2>
          </div>
          <Link
            href="/catalogue"
            className="hidden items-center gap-1 text-sm font-semibold text-forest-700 hover:text-forest-900 sm:inline-flex"
          >
            Tout voir <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.label}
              href="/catalogue"
              className="group relative overflow-hidden rounded-3xl shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
            >
              <div className="relative h-40">
                <Image
                  src={c.image}
                  alt={c.label}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-forest-950/85 via-forest-950/20 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4">
                <span className="font-heading text-lg font-bold text-white">{c.label}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-colors group-hover:bg-gold-400 group-hover:text-forest-950">
                  <c.icon className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ─── FEATURES ─────────────────────────────────────────────────────── */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="font-heading text-sm font-semibold uppercase tracking-wide text-forest-600">
              Pourquoi FoodChain AI
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-forest-950 sm:text-4xl">
              La fiabilité d&apos;une place de marché, adaptée au terrain
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="group rounded-3xl border border-forest-950/[0.06] bg-canvas p-6 transition-all duration-200 hover:-translate-y-1 hover:border-forest-200 hover:shadow-card-hover"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-700 text-white shadow-sm transition-colors group-hover:bg-gold-400 group-hover:text-forest-950">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-lg font-bold text-forest-950">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl shadow-card-hover">
              <Image
                src="/livraison.jpeg"
                alt="Livraison de produits frais"
                width={640}
                height={720}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-forest-950/60 to-transparent" />
            </div>
            <div className="absolute -bottom-5 -right-3 flex animate-float items-center gap-3 rounded-2xl bg-white p-4 shadow-card-hover sm:right-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <p className="font-heading text-sm font-bold text-forest-950">Suivi en direct</p>
                <p className="text-xs text-stone-500">EN&nbsp;ATTENTE → LIVRÉE</p>
              </div>
            </div>
          </div>

          <div>
            <p className="font-heading text-sm font-semibold uppercase tracking-wide text-forest-600">
              Simple, du champ à l&apos;assiette
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-forest-950 sm:text-4xl">
              Trois étapes, aucune friction
            </h2>
            <div className="mt-8 space-y-6">
              {STEPS.map((step) => (
                <div key={step.n} className="flex gap-5">
                  <span className="font-heading text-2xl font-extrabold text-gold-400">{step.n}</span>
                  <div className="border-l border-forest-950/10 pl-5">
                    <h3 className="font-heading text-lg font-bold text-forest-950">{step.title}</h3>
                    <p className="mt-1 text-sm text-stone-600">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link
              href="/register"
              className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-forest-700 px-6 py-3.5 font-semibold text-white shadow-sm transition-all hover:bg-forest-800 hover:shadow-md active:scale-95"
            >
              Commencer maintenant
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── ROLES ────────────────────────────────────────────────────────── */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-bold text-forest-950 sm:text-4xl">
              Une plateforme pour toute la chaîne
            </h2>
            <p className="mt-3 text-stone-600">
              Producteurs, distributeurs et commerces, réunis au même endroit.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {ROLES.map((r) => (
              <div key={r.label} className="group overflow-hidden rounded-3xl shadow-card">
                <div className="relative h-52">
                  <Image
                    src={r.image}
                    alt={r.label}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-forest-950/90 via-forest-950/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="font-heading text-lg font-bold text-white">{r.label}</p>
                    <p className="mt-0.5 text-xs text-forest-100">{r.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-10 text-center">
          <div className="mb-3 inline-flex items-center gap-1 rounded-full bg-gold-50 px-3 py-1 text-sm font-semibold text-gold-700 ring-1 ring-gold-200">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
            ))}
          </div>
          <h2 className="font-heading text-3xl font-bold text-forest-950 sm:text-4xl">
            Ils gagnent du temps et de l&apos;argent
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-3xl border border-forest-950/[0.06] bg-white p-6 shadow-card"
            >
              <Quote className="h-8 w-8 text-gold-300" />
              <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed text-stone-700">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-forest-950/[0.06] pt-4">
                <span className="relative h-10 w-10 overflow-hidden rounded-full">
                  <Image src={t.image} alt={t.name} fill className="object-cover" sizes="40px" />
                </span>
                <div>
                  <p className="font-heading text-sm font-bold text-forest-950">{t.name}</p>
                  <p className="text-xs text-stone-500">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ─── FINAL CTA ────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="grain mesh-forest relative overflow-hidden rounded-[2rem] px-6 py-16 text-center sm:px-16">
          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="font-heading text-3xl font-extrabold text-white sm:text-4xl">
              Rejoignez la révolution alimentaire africaine
            </h2>
            <p className="mt-4 text-forest-100">
              Inscription gratuite · Aucun matériel requis · Fonctionne sur tout mobile, même en 3G.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/register"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gold-400 px-7 py-4 font-semibold text-forest-950 shadow-glow-gold transition-all hover:bg-gold-300 active:scale-95 sm:w-auto"
              >
                S&apos;inscrire gratuitement
                <ArrowRight className="h-4 w-4" />
              </Link>
              <InstallButton />
            </div>
          </div>
        </div>
      </section>

      {/* ─── NEWSLETTER ───────────────────────────────────────────────────── */}
      <section className="border-t border-forest-950/[0.06] bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="font-heading text-sm font-semibold uppercase tracking-wide text-forest-600">
              Restez informé
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-forest-950 sm:text-3xl">
              Nos actualités, directement dans votre boîte mail
            </h2>
            <p className="mt-2 text-sm text-stone-600">
              Nouvelles offres, conseils anti-gaspillage et évolutions de la plateforme. Pas de spam.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </section>

      {/* ─── FOOTER ───────────────────────────────────────────────────────── */}
      <footer className="border-t border-forest-950/[0.06] bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-stone-500 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-forest-700">
              <Wheat className="h-4 w-4 text-white" />
            </span>
            <span className="font-heading font-bold text-forest-900">FoodChain AI</span>
          </div>
          <p>© {new Date().getFullYear()} FoodChain AI — Place de marché agroalimentaire.</p>
        </div>
      </footer>
    </div>
  );
}
