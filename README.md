# FoodChain AI — Frontend PWA

Place de marché agroalimentaire africaine — Next.js 15, TypeScript, Tailwind CSS v4, PWA offline-first.

## Lancement développement

```bash
cd foodchain-front
npm install
npm run dev
```

Application accessible sur **http://localhost:3000**

## Configuration

| Variable d'env | Défaut | Description |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `http://localhost:8080` | URL de base de l'API backend |

Créez un fichier `.env.local` à la racine du projet frontend :

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

## Build production

```bash
npm run build
npm run start
```

## Installation PWA

1. Ouvrir l'application dans Chrome/Safari mobile
2. Menu → "Ajouter à l'écran d'accueil"
3. L'application s'installe et fonctionne hors-ligne

## Test du mode hors-ligne

1. Lancer le dev server : `npm run dev`
2. Ouvrir http://localhost:3000/catalogue — les offres se chargent
3. Dans DevTools → Network → passer en Offline
4. Rafraîchir /catalogue → les offres du cache s'affichent
5. Ajouter des articles au panier → fonctionne (stockage IndexedDB)
6. Revenir en ligne → les commandes en attente se synchronisent

## Architecture

```
src/
├── app/                    # Routes (App Router)
│   ├── (auth)/            # login, register
│   ├── catalogue/         # Recherche et filtrage des offres
│   ├── panier/            # Panier offline-first (IndexedDB)
│   ├── commandes/         # Suivi des commandes acheteur
│   ├── vendeur/           # Offres et commandes vendeur
│   └── profil/            # Profil utilisateur
├── components/
│   ├── ui/                # Button, Card, Badge, StatusPill, Skeleton, Toast
│   ├── catalog/           # OfferCard
│   └── layout/            # Navbar, OfflineIndicator, Providers, PwaRegister
├── hooks/                 # useAuth, useCart, useNetworkStatus
├── lib/
│   ├── api/               # Client axios + endpoints typés
│   ├── auth/              # Zustand store JWT
│   └── offline/           # IndexedDB (idb), file de sync
└── types/                 # Types partagés
```

## Fonctionnalités offline

- **Catalogue** : offres mises en cache dans IndexedDB, consultables hors-ligne
- **Panier** : persistance dans IndexedDB, survit aux rechargements
- **File de synchronisation** : les commandes créées hors-ligne sont queued et envoyées à la reconnexion
- **Indicateur réseau** : bandeau amber visible quand hors-ligne

## Comptes de test (seed backend)

Mot de passe commun : `password123`

| Email | Rôle |
|---|---|
| farmer@foodchain.ai | Agriculteur (vendeur vérifié) |
| resto@foodchain.ai | Restaurant (acheteur) |
| grossiste@foodchain.ai | Grossiste (acheteur) |

Backend API : http://localhost:8080 — voir `foodchain-back/README.md`
