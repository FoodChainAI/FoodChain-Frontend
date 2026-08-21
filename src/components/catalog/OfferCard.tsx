'use client';
import Image from 'next/image';
import { ShoppingCart, MapPin, BadgeCheck, Package } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { categoryImage } from '@/lib/categoryImage';
import type { Offer } from '@/types';

interface OfferCardProps {
  offer: Offer;
  onAddToCart?: (offer: Offer) => void;
  isBuyer?: boolean;
}

export function OfferCard({ offer, onAddToCart, isBuyer }: OfferCardProps) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-forest-950/[0.06] bg-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover">
      {/* Image header */}
      <div className="relative h-32 overflow-hidden">
        <Image
          src={categoryImage(offer.product.category)}
          alt={offer.product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 640px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-linear-to-t from-forest-950/50 to-transparent" />
        <div className="absolute left-3 top-3">
          <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-forest-800 backdrop-blur">
            {offer.product.category}
          </span>
        </div>
        <div className="absolute right-3 top-3 flex flex-col items-end gap-1">
          {offer.sellerVerified && (
            <span className="inline-flex items-center gap-1 rounded-full bg-forest-700/95 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur">
              <BadgeCheck className="h-3 w-3" />
              Vérifié
            </span>
          )}
          {!offer.available && <Badge variant="red">Épuisé</Badge>}
        </div>
        <h3 className="absolute inset-x-3 bottom-2 font-heading text-lg font-bold text-white drop-shadow">
          {offer.product.name}
        </h3>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <div className="flex items-center gap-1.5 text-xs text-stone-500">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-forest-500" />
          <span className="truncate">{offer.location}</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-stone-500">
          <Package className="h-3.5 w-3.5 shrink-0 text-forest-500" />
          {offer.quantity} {offer.product.unit} disponibles
        </div>

        <div className="mt-auto flex items-end justify-between pt-2">
          <div>
            <p className="font-heading text-xl font-extrabold text-forest-800">
              {offer.price.toLocaleString('fr-FR')}
              <span className="ml-1 text-xs font-semibold text-stone-500">FCFA</span>
            </p>
            <p className="text-xs text-stone-400">/ {offer.product.unit}</p>
          </div>
          {isBuyer && offer.available && onAddToCart && (
            <button
              onClick={() => onAddToCart(offer)}
              className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-forest-700 px-3.5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-forest-800 active:scale-95"
            >
              <ShoppingCart className="h-4 w-4" />
              <span className="hidden sm:inline">Ajouter</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
