'use client';

import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';

const APP_URL = 'https://app.ionmaxultimate.com';

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};

type Variante = 'navbar' | 'hero' | 'card';

function yaInstalada(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

// Botón "Descargar app": si el navegador permite instalar esta web como PWA
// lanza el prompt nativo; si no (iOS, Firefox, ya instalada), lleva a la app
// donde también existe el botón de instalación.
export default function BotonInstalarPwa({ variant = 'hero' }: { variant?: Variante }) {
  const [instalable, setInstalable] = useState(false);
  const [oculto, setOculto] = useState(false);
  const [promptEvt, setPromptEvt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    if (yaInstalada()) {
      setOculto(true);
      return;
    }

    // Registrar el service worker para que el sitio sea instalable
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }

    const alPedirInstalacion = (e: Event) => {
      e.preventDefault();
      setPromptEvt(e as BeforeInstallPromptEvent);
      setInstalable(true);
    };
    const alInstalarse = () => setOculto(true);

    window.addEventListener('beforeinstallprompt', alPedirInstalacion);
    window.addEventListener('appinstalled', alInstalarse);
    return () => {
      window.removeEventListener('beforeinstallprompt', alPedirInstalacion);
      window.removeEventListener('appinstalled', alInstalarse);
    };
  }, []);

  if (oculto) return null;

  const instalar = async () => {
    if (!promptEvt) {
      window.location.href = APP_URL;
      return;
    }
    await promptEvt.prompt();
    const eleccion = await promptEvt.userChoice;
    setPromptEvt(null);
    setInstalable(false);
    if (eleccion.outcome === 'accepted') setOculto(true);
  };

  const esTarjeta = variant === 'card';
  const clases = esTarjeta
    ? 'group relative flex flex-col items-center gap-3 rounded-2xl border border-dashed border-gold-400/30 bg-gold-500/[0.04] p-6 text-center backdrop-blur-sm transition hover:border-gold-400/50 hover:bg-gold-500/[0.08]'
    : variant === 'navbar'
      ? 'hidden items-center gap-1.5 rounded-lg border border-gold-400/30 bg-gold-500/[0.08] px-3 py-2 text-xs font-bold text-gold-200 transition hover:bg-gold-500/[0.16] sm:inline-flex'
      : 'inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gold-400/40 bg-white/[0.04] px-8 py-4 text-sm font-bold text-slate-200 backdrop-blur transition hover:border-gold-400/60 hover:bg-white/[0.08] hover:text-white sm:w-auto';

  const contenido = esTarjeta ? (
    <>
      <span className="absolute right-3 top-3 rounded-full bg-gold-500 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#111318]">Gratis</span>
      <Download size={32} className="text-gold-300" />
      <div>
        <p className="text-sm font-bold text-white">Descargar App</p>
        <p className="text-[11px] text-slate-400">Instálala en tu pantalla de inicio</p>
      </div>
    </>
  ) : (
    <>
      <Download size={variant === 'navbar' ? 14 : 18} />
      <span>{instalable ? 'Instalar app' : 'Descargar app'}</span>
    </>
  );

  if (esTarjeta) {
    return (
      <button type="button" onClick={() => void instalar()} className={clases}>
        {contenido}
      </button>
    );
  }

  return (
    <button type="button" onClick={() => void instalar()} className={clases} aria-label="Descargar la app IÓN MAX">
      {contenido}
    </button>
  );
}
