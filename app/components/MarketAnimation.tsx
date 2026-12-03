'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

/* ============================================================
   MARKET ANIMATION — promo cinematográfica de lanzamiento (~25s)
   Escenas: logo → feed lista → feed cuadros → tienda → compra → CTA
   Todo CSS/JS — cero MB de video, corre en cualquier dispositivo.
   ============================================================ */

const DURACION = 25;
const ESCENAS = [
  { ini: 0,  fin: 4  },  // 1. Logo
  { ini: 4,  fin: 9  },  // 2. Feed lista
  { ini: 9,  fin: 13 },  // 3. Feed cuadros
  { ini: 13, fin: 17 },  // 4. Tienda
  { ini: 17, fin: 21 },  // 5. Compra
  { ini: 21, fin: 25 },  // 6. CTA
];

function escenaActual(t: number): number {
  const idx = ESCENAS.findIndex((e) => t >= e.ini && t < e.fin);
  return idx === -1 ? ESCENAS.length - 1 : idx;
}

/* ---------- mockups de la app (UI dibujada en CSS) ---------- */

function MarcoApp({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-[340px] overflow-hidden rounded-[2rem] border border-white/15 bg-[#0b0b10] shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
      <div className="flex items-center justify-between px-5 pt-3 pb-1">
        <span className="h-1.5 w-10 rounded-full bg-white/20" />
        <span className="text-[9px] font-bold tracking-[0.2em] text-slate-500">IÓN MAX</span>
        <span className="h-1.5 w-10 rounded-full bg-white/20" />
      </div>
      <div className="relative h-[380px] overflow-hidden">{children}</div>
    </div>
  );
}

const TARJETA = 'rounded-xl border border-white/10 bg-white/[0.04]';

function TarjetaProducto({ oferta = false, img = 'from-violet-500/30 to-fuchsia-500/20' }: { oferta?: boolean; img?: string }) {
  return (
    <div className={`${TARJETA} flex gap-3 p-2.5`}>
      <div className={`h-16 w-16 shrink-0 rounded-lg bg-gradient-to-br ${img}`} />
      <div className="min-w-0 flex-1">
        <div className="h-2 w-3/4 rounded bg-white/15" />
        <div className="mt-1.5 h-2 w-1/2 rounded bg-white/10" />
        <div className="mt-2 flex items-center justify-between">
          <span className="text-[11px] font-extrabold text-gold-300">$45.00</span>
          {oferta && <span className="rounded bg-rose-500/20 px-1.5 py-0.5 text-[8px] font-bold text-rose-300">OFERTA</span>}
        </div>
      </div>
    </div>
  );
}

function EscenaLogo() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-6 px-8 text-center">
      <div className="ma-logo-pop relative">
        <div className="absolute -inset-8 rounded-full bg-gold-400/20 blur-3xl" />
        <Image src="/logo.png" alt="IÓN MAX" width={120} height={120} className="relative h-28 w-28 object-contain drop-shadow-[0_0_40px_rgba(228,190,90,0.45)]" priority />
      </div>
      <div className="ma-titulo overflow-hidden">
        <p className="titulo-display bg-gradient-to-r from-slate-100 via-gold-200 to-slate-100 bg-clip-text text-4xl font-extrabold tracking-[0.3em] text-transparent">
          IÓN MAX
        </p>
      </div>
      <p className="ma-subtitle text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
        Tu mercado, tu mundo
      </p>
      <div className="ma-linea h-px w-40 bg-gradient-to-r from-transparent via-gold-400/70 to-transparent" />
    </div>
  );
}

function EscenaFeed({ modo }: { modo: 'lista' | 'cuadros' }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 px-4 pt-3">
        <div className="h-7 flex-1 rounded-full bg-white/5" />
        <div className={`rounded-full px-2 py-1 text-[8px] font-bold ${modo === 'lista' ? 'bg-gold-400/25 text-gold-200' : 'bg-white/5 text-slate-500'}`}>Lista</div>
        <div className={`rounded-full px-2 py-1 text-[8px] font-bold ${modo === 'cuadros' ? 'bg-gold-400/25 text-gold-200' : 'bg-white/5 text-slate-500'}`}>Cuadros</div>
      </div>
      {modo === 'lista' ? (
        <div className="ma-scroll flex flex-1 flex-col gap-2.5 overflow-hidden p-4 pt-3">
          <TarjetaProducto oferta img="from-sky-500/30 to-blue-500/20" />
          <TarjetaProducto img="from-emerald-500/30 to-teal-500/20" />
          <TarjetaProducto oferta img="from-amber-500/30 to-orange-500/20" />
          <TarjetaProducto img="from-rose-500/30 to-pink-500/20" />
          <TarjetaProducto img="from-violet-500/30 to-purple-500/20" />
          <TarjetaProducto img="from-cyan-500/30 to-sky-500/20" />
          <TarjetaProducto img="from-lime-500/30 to-green-500/20" />
        </div>
      ) : (
        <div className="ma-grid flex flex-1 flex-col gap-2.5 overflow-hidden p-4 pt-3">
          <div className="grid grid-cols-2 gap-2.5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className={`${TARJETA} overflow-hidden`}>
                <div className={`h-20 bg-gradient-to-br ${['from-sky-500/30 to-blue-500/20', 'from-emerald-500/30 to-teal-500/20', 'from-amber-500/30 to-orange-500/20', 'from-rose-500/30 to-pink-500/20', 'from-violet-500/30 to-purple-500/20', 'from-cyan-500/30 to-sky-500/20'][i]}`} />
                <div className="space-y-1.5 p-2">
                  <div className="h-1.5 w-3/4 rounded bg-white/15" />
                  <div className="flex justify-between"><span className="text-[9px] font-extrabold text-gold-300">$45.00</span><span className="text-[7px] text-slate-500">★4.9</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function EscenaTienda() {
  return (
    <div className="flex h-full flex-col">
      {/* banner tienda */}
      <div className="relative h-24 bg-gradient-to-r from-indigo-600/50 via-purple-600/40 to-pink-600/40">
        <div className="absolute -bottom-5 left-4 flex items-end gap-3">
          <div className="h-12 w-12 rounded-full border-2 border-[#0b0b10] bg-gradient-to-br from-gold-400 to-amber-600" />
          <div className="mb-1">
            <div className="h-2 w-24 rounded bg-white/70" />
            <div className="mt-1 h-1.5 w-16 rounded bg-white/30" />
          </div>
        </div>
      </div>
      <div className="mt-8 flex-1 space-y-2.5 px-4">
        <div className="flex gap-2 overflow-hidden">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-20 w-28 shrink-0 rounded-xl bg-gradient-to-br from-white/10 to-white/5" />
          ))}
        </div>
        <TarjetaProducto img="from-fuchsia-500/30 to-purple-500/20" />
        <TarjetaProducto img="from-sky-500/30 to-indigo-500/20" />
        <div className="ma-boton-carrito mx-auto mt-3 w-fit rounded-full bg-gold-400 px-5 py-2 text-[10px] font-extrabold text-black">
          Ver tienda
        </div>
      </div>
    </div>
  );
}

function EscenaCompra() {
  return (
    <div className="relative flex h-full flex-col">
      <div className="flex-1 space-y-2.5 p-4 pt-6">
        <div className={`${TARJETA} flex items-center gap-3 p-3`}>
          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-fuchsia-500/40 to-purple-500/30" />
          <div className="flex-1 space-y-1.5"><div className="h-2 w-2/3 rounded bg-white/15" /><div className="h-1.5 w-1/3 rounded bg-white/10" /></div>
          <span className="text-[10px] font-extrabold text-gold-300">$45.00</span>
        </div>
        <div className={`${TARJETA} space-y-1.5 p-3`}>
          <div className="h-2 w-1/2 rounded bg-white/15" />
          <div className="h-2 w-1/3 rounded bg-white/10" />
          <div className="flex justify-between pt-1"><span className="text-[9px] text-slate-500">Total</span><span className="text-[11px] font-extrabold text-white">$45.00</span></div>
        </div>
      </div>
      {/* modal de confirmación */}
      <div className="ma-modal absolute inset-x-6 bottom-6 rounded-2xl border border-emerald-400/30 bg-[#101018] p-4 shadow-2xl">
        <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
        </div>
        <p className="text-center text-[11px] font-extrabold text-white">¡Pedido enviado!</p>
        <p className="mt-0.5 text-center text-[9px] text-slate-400">El vendedor ya fue notificado por WhatsApp</p>
      </div>
    </div>
  );
}

function EscenaCta() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-5 px-8 text-center">
      <Image src="/logo.png" alt="IÓN MAX" width={72} height={72} className="h-16 w-16 object-contain drop-shadow-[0_0_30px_rgba(228,190,90,0.4)]" />
      <p className="text-lg font-extrabold tracking-wide text-white">Crea tu cuenta gratis</p>
      <div className="flex flex-col items-center gap-2.5">
        <div className="ma-boton-cta w-48 rounded-full bg-gold-400 py-2.5 text-center text-[11px] font-extrabold text-black">Crear cuenta</div>
        <div className="w-48 rounded-full border border-white/20 py-2.5 text-center text-[11px] font-bold text-slate-300">Descargar la app</div>
      </div>
      <p className="text-[9px] uppercase tracking-[0.3em] text-slate-500">Disponible en toda América</p>
    </div>
  );
}

const ESCENAS_UI = [
  <EscenaLogo key="logo" />,
  <EscenaFeed key="feed" modo="lista" />,
  <EscenaFeed key="grid" modo="cuadros" />,
  <EscenaTienda key="tienda" />,
  <EscenaCompra key="compra" />,
  <EscenaCta key="cta" />,
];

const CAPTIONS = [
  'La marca que conecta continentes',
  'Explora el feed en tiempo real',
  'Miles de productos en cuadros',
  'Tiendas verificadas, compras seguras',
  'Pide en segundos, sin llamadas',
  'Únete a IÓN MAX — gratis',
];

export default function MarketAnimation() {
  const [t, setT] = useState(0);
  const [activo, setActivo] = useState(true);

  useEffect(() => {
    if (!activo) return;
    const inicio = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const elapsed = ((now - inicio) / 1000) % DURACION;
      setT(elapsed);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [activo]);

  const escena = escenaActual(t);
  const progreso = (t / DURACION) * 100;

  return (
    <div className="relative">
      <style>{`
        @keyframes ma-pop { 0% { transform: scale(0.4) rotate(-8deg); opacity: 0 } 60% { transform: scale(1.12) rotate(2deg); opacity: 1 } 100% { transform: scale(1) rotate(0); opacity: 1 } }
        @keyframes ma-titulo { 0% { transform: translateY(110%) } 100% { transform: translateY(0) } }
        @keyframes ma-sub { 0% { opacity: 0; letter-spacing: 0.6em } 100% { opacity: 1; letter-spacing: 0.35em } }
        @keyframes ma-linea { 0% { transform: scaleX(0) } 100% { transform: scaleX(1) } }
        @keyframes ma-scroll { 0% { transform: translateY(0) } 100% { transform: translateY(-46%) } }
        @keyframes ma-grid { 0% { transform: scale(0.92); opacity: 0 } 100% { transform: scale(1); opacity: 1 } }
        @keyframes ma-boton { 0% { transform: scale(0.6); opacity: 0 } 60% { transform: scale(1.08) } 100% { transform: scale(1); opacity: 1 } }
        @keyframes ma-modal { 0% { transform: translateY(120%); opacity: 0 } 70% { transform: translateY(-4%) } 100% { transform: translateY(0); opacity: 1 } }
        @keyframes ma-fadein { 0% { opacity: 0; transform: translateY(14px) } 100% { opacity: 1; transform: translateY(0) } }
        @keyframes ma-glow { 0%,100% { opacity: 0.5 } 50% { opacity: 1 } }
        .ma-logo-pop { animation: ma-pop 1.4s cubic-bezier(.2,1.4,.4,1) both; }
        .ma-titulo > p { animation: ma-titulo 0.9s cubic-bezier(.2,1.2,.3,1) 0.5s both; }
        .ma-subtitle { animation: ma-sub 1s ease 1s both; }
        .ma-linea { animation: ma-linea 1s ease 1.4s both, ma-glow 2.5s ease-in-out infinite; }
        .ma-scroll { animation: ma-scroll 5s linear infinite; }
        .ma-grid { animation: ma-grid 0.8s cubic-bezier(.2,1.2,.3,1) both; }
        .ma-boton-carrito { animation: ma-boton 0.7s cubic-bezier(.2,1.4,.4,1) both; }
        .ma-boton-cta { animation: ma-boton 0.8s cubic-bezier(.2,1.4,.4,1) both, ma-glow 2s ease-in-out 1s infinite; }
        .ma-modal { animation: ma-modal 0.8s cubic-bezier(.2,1.2,.3,1) 0.3s both; }
        .ma-caption { animation: ma-fadein 0.6s ease both; }
      `}</style>

      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#050507] shadow-[0_40px_120px_rgba(0,0,0,0.7)]">
        {/* escena actual */}
        <div key={escena} className="relative">
          {escena <= 1 ? (
            <div className="flex justify-center p-6 sm:p-10"><div className="w-full max-w-md">{ESCENAS_UI[escena]}</div></div>
          ) : (
            <MarcoApp>{ESCENAS_UI[escena]}</MarcoApp>
          )}
        </div>

        {/* caption inferior */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-6 pb-5 pt-10 text-center">
          <p key={escena} className="ma-caption text-sm font-semibold text-slate-200 sm:text-base">
            {CAPTIONS[escena]}
          </p>
        </div>

        {/* barra de progreso del video */}
        <div className="absolute left-0 right-0 top-0 h-0.5 bg-white/10">
          <div className="h-full bg-gradient-to-r from-gold-400 to-amber-300 transition-[width] duration-100" style={{ width: `${progreso}%` }} />
        </div>

        {/* indicador escena */}
        <div className="absolute right-4 top-4 flex gap-1.5">
          {ESCENAS.map((_, i) => (
            <span key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === escena ? 'w-5 bg-gold-400' : 'w-1.5 bg-white/25'}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
