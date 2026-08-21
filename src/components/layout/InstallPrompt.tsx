'use client';
import { useState } from 'react';
import { Download, X } from 'lucide-react';
import { useInstallPrompt } from '@/hooks/useInstallPrompt';
import { IOSInstallHelp } from './IOSInstallHelp';

const DISMISS_KEY = 'fc_install_dismissed';

export function InstallPrompt() {
  const { canInstall, isIOS, promptInstall } = useInstallPrompt();
  const [dismissed, setDismissed] = useState(
    typeof window !== 'undefined' && localStorage.getItem(DISMISS_KEY) === '1'
  );
  const [showIOSHelp, setShowIOSHelp] = useState(false);

  function dismiss() {
    setDismissed(true);
    localStorage.setItem(DISMISS_KEY, '1');
  }

  async function install() {
    const result = await promptInstall();
    if (result === 'ios') setShowIOSHelp(true);
  }

  if (!canInstall || dismissed) return <IOSInstallHelp open={showIOSHelp} onClose={() => setShowIOSHelp(false)} />;

  return (
    <>
      <div className="fixed inset-x-4 bottom-6 z-40 mx-auto max-w-sm animate-fade-up sm:left-auto sm:right-6 sm:mx-0">
        <div className="flex items-center gap-3 rounded-2xl border border-forest-950/[0.08] bg-white p-3 shadow-card-hover">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-700 text-white">
            <Download className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-heading text-sm font-bold text-forest-950">Installer FoodChain AI</p>
            <p className="text-xs text-stone-500">Accès rapide, même hors-ligne</p>
          </div>
          <button
            onClick={install}
            className="shrink-0 cursor-pointer rounded-xl bg-gold-400 px-3.5 py-2 text-sm font-semibold text-forest-950 transition-colors hover:bg-gold-300"
          >
            Installer
          </button>
          <button
            onClick={dismiss}
            aria-label="Fermer"
            className="shrink-0 cursor-pointer rounded-lg p-1.5 text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <IOSInstallHelp open={showIOSHelp} onClose={() => setShowIOSHelp(false)} />
    </>
  );
}
