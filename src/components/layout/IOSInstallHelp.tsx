'use client';
import { Share, Plus } from 'lucide-react';

export function IOSInstallHelp({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-forest-950/40 p-4 backdrop-blur-sm sm:items-center"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-card-hover"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="font-heading text-lg font-bold text-forest-950">Installer sur iPhone</h3>
        <ol className="mt-4 space-y-3 text-sm text-stone-600">
          <li className="flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-forest-50 text-forest-700">
              <Share className="h-4 w-4" />
            </span>
            Appuyez sur le bouton <strong>Partager</strong> dans Safari
          </li>
          <li className="flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-forest-50 text-forest-700">
              <Plus className="h-4 w-4" />
            </span>
            Choisissez <strong>« Sur l&apos;écran d&apos;accueil »</strong>
          </li>
        </ol>
        <button
          onClick={onClose}
          className="mt-6 w-full cursor-pointer rounded-xl bg-forest-700 py-3 font-semibold text-white transition-colors hover:bg-forest-800"
        >
          Compris
        </button>
      </div>
    </div>
  );
}
