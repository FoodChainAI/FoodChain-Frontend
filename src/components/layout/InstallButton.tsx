'use client';
import { useState } from 'react';
import { Download, Check } from 'lucide-react';
import { useInstallPrompt } from '@/hooks/useInstallPrompt';
import { IOSInstallHelp } from './IOSInstallHelp';

/** Explicit "install the app" button for use inside pages (e.g. landing CTA). */
export function InstallButton() {
  const { canInstall, installed, promptInstall } = useInstallPrompt();
  const [showIOSHelp, setShowIOSHelp] = useState(false);

  if (installed) {
    return (
      <span className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-7 py-4 font-semibold text-white">
        <Check className="h-4 w-4" /> Application installée
      </span>
    );
  }

  if (!canInstall) return null;

  async function install() {
    const result = await promptInstall();
    if (result === 'ios') setShowIOSHelp(true);
  }

  return (
    <>
      <button
        onClick={install}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur transition-colors hover:bg-white/20 sm:w-auto"
      >
        <Download className="h-4 w-4" />
        Installer l&apos;application
      </button>
      <IOSInstallHelp open={showIOSHelp} onClose={() => setShowIOSHelp(false)} />
    </>
  );
}
