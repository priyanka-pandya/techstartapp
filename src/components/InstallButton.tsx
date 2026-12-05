import React, { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { Language } from '../types';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const LABEL: Record<Language, string> = {
  en: 'Install App',
  hi: 'App Install Karein',
  gu: 'એપ ઇન્સ્ટોલ કરો',
};

// Shows only when the browser says the app can be installed (Android/Chrome/Edge/desktop).
// iPhone has no such event: users add it via Share > Add to Home Screen.
export function InstallButton({ lang }: { lang: Language }) {
  const [evt, setEvt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setEvt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => setEvt(null);
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  if (!evt) return null;
  return (
    <button
      type="button"
      onClick={async () => {
        await evt.prompt();
        await evt.userChoice;
        setEvt(null);
      }}
      className="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 rounded-md bg-emerald-600 dark:bg-[#00E58F] text-white dark:text-[#07110C] text-xs font-semibold cursor-pointer"
    >
      <Download className="w-3.5 h-3.5" />
      <span className="hidden sm:inline">{LABEL[lang]}</span>
    </button>
  );
}
