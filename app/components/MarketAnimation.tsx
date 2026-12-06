'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';

/* ============================================================
   MARKET ANIMATION v4 — clon fiel de la app real (~34s, 16:9)
   Replica: pill nav Red General/Tiendas/Ranking, buscador
   glass, badges, feed cards, grid catálogo, tiendas, ranking,
   modal de pedido real, chat. Cursor animado + Web Audio.
   ============================================================ */

const DURACION = 34;
const ESCENAS = [
  { ini: 0,    fin: 3.2  },  // 0 Intro
  { ini: 3.2,  fin: 7.5  },  // 1 Login
  { ini: 7.5,  fin: 12   },  // 2 Red General (feed)
  { ini: 12,   fin: 15.5 },  // 3 Catálogo grid
  { ini: 15.5, fin: 19.5 },  // 4 Tiendas
  { ini: 19.5, fin: 22.5 },  // 5 Ranking
  { ini: 22.5, fin: 26.5 },  // 6 Pedido confirmado
  { ini: 26.5, fin: 30   },  // 7 Chat
  { ini: 30,   fin: 34   },  // 8 CTA
];

const escenaActual = (t: number) => {
  const i = ESCENAS.findIndex((e) => t >= e.ini && t < e.fin);
  return i === -1 ? ESCENAS.length - 1 : i;
};

/* ================= SONIDO ================= */
function useSonido() {
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const asegurar = useCallback(() => {
    if (!ctxRef.current) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ctxRef.current = new AC();
      masterRef.current = ctxRef.current.createGain();
      masterRef.current.gain.value = 0.55;
      masterRef.current.connect(ctxRef.current.destination);
    }
    if (ctxRef.current.state === 'suspended') void ctxRef.current.resume();
  }, []);
  const nota = useCallback((f: number, t0: number, d: number, v: number, type: OscillatorType = 'sine') => {
    const ctx = ctxRef.current!, m = masterRef.current!;
    const o = ctx.createOscillator(); o.type = type; o.frequency.value = f;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(v, t0 + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
    o.connect(g); g.connect(m); o.start(t0); o.stop(t0 + d + 0.05);
  }, []);
  const intro = useCallback(() => {
    asegurar(); const ctx = ctxRef.current!, m = masterRef.current!;
    const o = ctx.createOscillator(); o.type = 'sawtooth';
    o.frequency.setValueAtTime(80, ctx.currentTime); o.frequency.exponentialRampToValueAtTime(700, ctx.currentTime + 2.6);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass';
    f.frequency.setValueAtTime(300, ctx.currentTime); f.frequency.exponentialRampToValueAtTime(4000, ctx.currentTime + 2.6);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.13, ctx.currentTime + 2.2); g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 3);
    o.connect(f); f.connect(g); g.connect(m); o.start(); o.stop(ctx.currentTime + 3.1);
    const dur = 2.8, buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(i / d.length, 2);
    const s = ctx.createBufferSource(); s.buffer = buf;
    const ng = ctx.createGain(); ng.gain.value = 0.1; s.connect(ng); ng.connect(m); s.start();
  }, [asegurar]);
  const whoosh = useCallback(() => {
    asegurar(); const ctx = ctxRef.current!, m = masterRef.current!, dur = 0.45;
    const buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const s = ctx.createBufferSource(); s.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.2;
    f.frequency.setValueAtTime(300, ctx.currentTime); f.frequency.exponentialRampToValueAtTime(3400, ctx.currentTime + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.26, ctx.currentTime + 0.07); g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    s.connect(f); f.connect(g); g.connect(m); s.start();
  }, [asegurar]);
  const click = useCallback(() => { asegurar(); const ctx = ctxRef.current!; nota(880, ctx.currentTime, 0.07, 0.2, 'triangle'); nota(1400, ctx.currentTime + 0.01, 0.05, 0.09, 'sine'); }, [asegurar, nota]);
  const tipeo = useCallback(() => { asegurar(); const ctx = ctxRef.current!; for (let i = 0; i < 4; i++) nota(1800 + Math.random() * 400, ctx.currentTime + i * 0.05, 0.03, 0.05, 'square'); }, [asegurar, nota]);
  const pop = useCallback(() => { asegurar(); const ctx = ctxRef.current!; nota(500, ctx.currentTime, 0.09, 0.17, 'sine'); nota(760, ctx.currentTime + 0.05, 0.12, 0.13, 'sine'); }, [asegurar, nota]);
  const success = useCallback(() => { asegurar(); const ctx = ctxRef.current!; [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => nota(f, ctx.currentTime + i * 0.1, 0.7, 0.19)); }, [asegurar, nota]);
  const fanfarra = useCallback(() => { asegurar(); const ctx = ctxRef.current!; [392, 523.25, 659.25, 783.99].forEach((f, i) => { nota(f, ctx.currentTime + i * 0.12, 0.9, 0.17); nota(f / 2, ctx.currentTime + i * 0.12, 0.9, 0.09, 'triangle'); }); }, [asegurar, nota]);
  return { asegurar, intro, whoosh, click, tipeo, pop, success, fanfarra };
}

/* ================= UI CLONADA ================= */

const GOLD = '#cfd5dc';
const SURF = '#14161a';
const BORD = 'border-white/10';

function BrowserFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="ma-browser flex h-full w-full flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0d0d12] shadow-[0_35px_100px_rgba(0,0,0,0.8)]">
      <div className="flex items-center gap-3 border-b border-white/10 bg-[#14161a] px-4 py-2">
        <div className="flex gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" /><span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" /></div>
        <div className="mx-auto flex items-center gap-1.5 rounded-md bg-black/50 px-3 py-1 text-[9px] text-slate-400">
          <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
          app.ionmaxultimate.com/marketplace
        </div>
        <div className="w-8" />
      </div>
      {/* navbar superior real */}
      <div className="flex items-center gap-4 border-b border-white/10 bg-[#101014] px-5 py-2.5">
        <div className="flex items-center gap-2"><Image src="/logo.png" alt="" width={24} height={24} className="h-6 w-6 object-contain" /><span className="text-[11px] font-extrabold tracking-wider text-white">IÓN MAX</span></div>
        <div className="hidden flex-1 items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-[9px] text-slate-500 lg:flex">🔍 Buscar productos, tiendas…</div>
        <div className="ml-auto flex items-center gap-2">
          <span className="hidden rounded-lg px-3 py-1.5 text-[9px] font-bold text-slate-300 sm:block">Inicio</span>
          <span className="rounded-lg px-3 py-1.5 text-[9px] font-extrabold text-black" style={{ background: GOLD }}>Vende con IÓN MAX</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 text-[9px] font-bold text-white">U</span>
        </div>
      </div>
      <div className="relative flex-1 overflow-hidden bg-[#0a0a0e]">{children}</div>
    </div>
  );
}

/* Pill nav real: Red General / Tiendas / Ranking */
function PillNav({ activa }: { activa: 'catalogo' | 'socios' | 'ranking' }) {
  const tabs = [
    { id: 'catalogo' as const, icono: '🌐', label: 'Red General' },
    { id: 'socios' as const, icono: '🏪', label: 'Tiendas' },
    { id: 'ranking' as const, icono: '🏆', label: 'Ranking' },
  ];
  return (
    <div className="flex items-center gap-2 border-b border-white/10 bg-[#0d0d12] px-4 py-2.5">
      {tabs.map((tab) => (
        <span key={tab.id} className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[9px] font-bold tracking-wide transition ${activa === tab.id ? 'border-[#cfd5dc]/60 bg-[#cfd5dc]/10 text-white' : 'border-white/10 text-slate-400'}`}>
          {activa === tab.id && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
          {tab.icono} {tab.label}
        </span>
      ))}
      <span className="ml-auto hidden text-[8px] text-slate-600 sm:block">Explorar ↓</span>
    </div>
  );
}

/* Buscador + filtros glass */
function SearchBar() {
  return (
    <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-2">
      <div className="flex h-7 flex-1 items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 text-[9px] text-slate-500">
        <span>🔍</span> Buscar productos, marcas, tiendas…
      </div>
      <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[8px] font-semibold text-slate-400">Todas las categorías ▾</span>
      <span className="hidden rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[8px] font-semibold text-slate-400 sm:block">Precio ▾</span>
      <span className="hidden rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[8px] font-semibold text-slate-400 md:block">Envío ▾</span>
      {/* toggle feed/catalogo */}
      <span className="flex overflow-hidden rounded-lg border border-white/10">
        <span className="bg-[#cfd5dc]/15 px-2 py-1.5 text-[8px] font-bold text-white">☰</span>
        <span className="bg-white/5 px-2 py-1.5 text-[8px] font-bold text-slate-500">⊞</span>
      </span>
    </div>
  );
}

/* Tarjeta catálogo REAL (grid) */
function CardCatalogo({ i, grad }: { i: number; grad: string }) {
  const badges = i % 3 === 0 ? 'oferta' : i % 3 === 1 ? 'envio' : 'nuevo';
  return (
    <div className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#14161a] shadow-lg transition hover:-translate-y-1 hover:border-[#cfd5dc]/40">
      <div className={`relative h-[92px] w-full overflow-hidden bg-gradient-to-br ${grad}`}>
        <div className="absolute inset-0 bg-gradient-to-t from-[#14161a] via-transparent to-transparent opacity-80" />
        <div className="absolute left-1.5 top-1.5 flex flex-col gap-0.5">
          {badges === 'oferta' && <span className="rounded-full bg-orange-500 px-1.5 py-0.5 text-[7px] font-black text-white">✦ OFERTA</span>}
          {badges === 'envio' && <span className="rounded-full bg-green-950 px-1.5 py-0.5 text-[7px] font-bold text-white">🚚 Envío gratis</span>}
          {badges === 'nuevo' && <span className="rounded-full bg-sky-500 px-1.5 py-0.5 text-[7px] font-black text-slate-950">✦ NUEVO</span>}
        </div>
        <div className="absolute right-1.5 top-1.5 flex items-center gap-1 rounded-full bg-slate-900/90 p-0.5 pr-1.5">
          <span className="h-4 w-4 rounded bg-gradient-to-br from-emerald-400 to-teal-600" />
          <span className="hidden text-[7px] font-semibold text-slate-300 xl:block">Tienda</span>
          <span className="flex h-2.5 w-2.5 items-center justify-center rounded-full bg-sky-500 text-[6px] text-white">✓</span>
        </div>
        <span className="absolute bottom-1 left-1.5 rounded bg-slate-900/90 px-1 py-0.5 font-mono text-[6px] text-slate-300">ID: X{1000 + i * 37}</span>
      </div>
      <div className="flex flex-1 flex-col justify-between space-y-1 p-2">
        <div className="flex items-center justify-between text-[8px]">
          <span className="uppercase tracking-wider text-slate-500">{['Tecnología', 'Moda', 'Hogar', 'Belleza'][i % 4]}</span>
          <span className="flex items-center gap-0.5 rounded bg-[#cfd5dc]/10 px-1 py-0.5 font-bold text-[#cfd5dc]">↗ {18 + i * 4}%</span>
        </div>
        <div className="flex items-end justify-between">
          <span className="nums-tabular text-[13px] font-extrabold text-white">${(19.99 + i * 8).toFixed(2)}</span>
          <span className="flex items-center gap-0.5 rounded border border-white/10 bg-white/5 px-1 py-0.5 text-[8px] font-bold text-slate-300">{i % 2 ? '♥' : '♡'}</span>
        </div>
        <span className="ma-shine rounded-lg bg-[#cfd5dc] py-1.5 text-center text-[8px] font-extrabold uppercase text-[#111318]">Pedir</span>
      </div>
    </div>
  );
}

const GRADS = ['from-violet-600/70 to-fuchsia-600/50', 'from-sky-600/70 to-blue-600/50', 'from-emerald-600/70 to-teal-600/50', 'from-amber-600/70 to-orange-600/50', 'from-rose-600/70 to-pink-600/50', 'from-cyan-600/70 to-sky-600/50', 'from-indigo-600/70 to-purple-600/50', 'from-lime-600/70 to-green-600/50'];

/* --- Escenas --- */
function EscenaIntro() {
  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden bg-[#04050a] px-8 text-center">
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-emerald-500/15 blur-[120px] ma-aurora1" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-sky-500/15 blur-[120px] ma-aurora2" />
      {Array.from({ length: 18 }).map((_, i) => (
        <span key={i} className="ma-particula absolute h-1 w-1 rounded-full bg-emerald-300/60" style={{ left: `${8 + (i * 47) % 84}%`, top: `${10 + (i * 31) % 80}%`, animationDelay: `${(i % 9) * 0.35}s` }} />
      ))}
      <div className="ma-logo-pop relative mb-5">
        <div className="absolute -inset-12 animate-pulse rounded-full bg-emerald-400/20 blur-3xl" />
        <Image src="/logo.png" alt="IÓN MAX" width={120} height={120} className="relative h-24 w-24 object-contain drop-shadow-[0_0_60px_rgba(52,211,153,0.55)]" priority />
      </div>
      <h2 className="ma-titulo titulo-display bg-gradient-to-r from-white via-emerald-200 to-white bg-clip-text text-5xl font-extrabold tracking-[0.2em] text-transparent sm:text-6xl">IÓN MAX</h2>
      <p className="ma-subtitulo mt-3 text-sm font-semibold uppercase tracking-[0.45em] text-slate-400">El mercado que conecta continentes</p>
      <div className="ma-linea mt-5 h-px w-56 bg-gradient-to-r from-transparent via-emerald-400/80 to-transparent" />
    </div>
  );
}

function EscenaLogin() {
  return (
    <div className="flex h-full items-center justify-center bg-[#0a0a0e]">
      <div className="ma-card w-[310px] rounded-2xl border border-white/10 bg-[#14161a] p-6 shadow-2xl">
        <div className="flex flex-col items-center gap-2 text-center">
          <Image src="/logo.png" alt="" width={44} height={44} className="h-11 w-11 object-contain" />
          <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-emerald-300">Acceso seguro</p>
          <h3 className="text-lg font-extrabold text-white">Crear cuenta gratis</h3>
          <div className="flex flex-wrap justify-center gap-x-2.5 gap-y-1 text-[8px] font-semibold text-slate-400"><span className="text-emerald-400">✓</span> Tiendas verificadas <span className="text-emerald-400">✓</span> Envíos <span className="text-emerald-400">✓</span> Soporte</div>
        </div>
        <div className="mt-4 space-y-2">
          <div className="ma-campo rounded-lg border border-white/10 bg-black px-3.5 py-2.5"><span className="ma-tipeado block truncate text-[10px] text-slate-300">comprador@email.com</span><span className="text-[8px] text-slate-600">Correo electrónico</span></div>
          <div className="ma-campo2 rounded-lg border border-white/10 bg-black px-3.5 py-2.5"><span className="text-[10px] text-slate-300">••••••••••</span><span className="text-[8px] text-slate-600">Contraseña</span></div>
          <div className="ma-boton-login rounded-lg bg-emerald-400 py-2.5 text-center text-[10px] font-extrabold uppercase tracking-wide text-emerald-950">Continuar gratis</div>
          <p className="pt-1 text-center text-[8px] text-slate-500">¿Ya tienes cuenta? <span className="font-semibold text-emerald-300">Iniciar sesión</span></p>
        </div>
      </div>
    </div>
  );
}

/* Feed card real (TarjetaProductoFeed) */
function CardFeed({ i }: { i: number }) {
  const liked = i % 2 === 0;
  return (
    <article className="ma-card flex gap-3.5 overflow-hidden rounded-3xl border border-white/10 bg-[#14161a]/90 p-3.5 shadow-lg">
      <div className={`relative h-[108px] w-[108px] shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br ${GRADS[i % 8]}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.3),transparent_60%)]" />
        {i % 3 === 0 && <span className="absolute left-1.5 top-1.5 rounded-full bg-orange-500 px-2 py-0.5 text-[7px] font-black text-white">✦ OFERTA</span>}
        {i % 3 === 1 && <span className="absolute left-1.5 top-1.5 rounded-full bg-green-950 px-2 py-0.5 text-[7px] font-bold text-white">🚚 Envío gratis</span>}
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-[12px] font-bold text-white">Producto destacado #{i + 1}</p>
            <div className="mt-1 flex items-center gap-1.5">
              <span className="h-4 w-4 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600" />
              <span className="truncate text-[9px] text-slate-400">Tienda Verificada</span>
              <span className="flex h-2.5 w-2.5 items-center justify-center rounded-full bg-sky-500 text-[6px] text-white">✓</span>
            </div>
          </div>
          <div className="text-right">
            <span className="nums-tabular block text-lg font-extrabold text-[#cfd5dc]">${(29.99 + i * 9).toFixed(2)}</span>
            {i % 3 === 0 && <span className="text-[8px] text-slate-500 line-through">${(39.99 + i * 9).toFixed(2)}</span>}
          </div>
        </div>
        <p className="mt-1 line-clamp-1 text-[9px] text-slate-500">Descripción breve del producto · categoría</p>
        <div className="mt-auto flex items-center justify-between pt-1.5">
          <div className="flex items-center gap-1.5">
            <span className="rounded-full bg-[#cfd5dc]/10 px-1.5 py-0.5 text-[8px] font-bold text-[#cfd5dc]">↗ {15 + i * 3}%</span>
            <span className="text-[8px] text-slate-500">★ 4.{8 + (i % 2)} · {20 + i * 9} vendidos</span>
          </div>
          <div className="flex items-center gap-1">
            <span className={`ma-likepop flex h-6 w-6 items-center justify-center rounded-full border text-[9px] ${liked ? 'ma-pulse-soft border-red-400/50 bg-red-500/15 text-red-400' : 'border-white/15 bg-white/5 text-slate-400'}`} style={{ animationDelay: `${0.5 + i * 0.6}s` }}>{liked ? '♥' : '♡'}</span>
            <span className="flex h-6 items-center justify-center rounded-full border border-white/15 bg-white/5 px-2 text-[8px] text-slate-300">↗</span>
            <span className="flex h-6 items-center justify-center rounded-full border border-[#cfd5dc]/40 bg-[#cfd5dc]/10 px-3 text-[8px] font-bold tracking-wide text-[#cfd5dc]">Ver producto</span>
            <span className="flex h-6 items-center justify-center rounded-full bg-[#cfd5dc] px-3 text-[8px] font-extrabold uppercase text-[#111318]">Pedir</span>
          </div>
        </div>
      </div>
    </article>
  );
}

function EscenaRedGeneral() {
  return (
    <div className="relative flex h-full flex-col">
      <PillNav activa="catalogo" />
      <SearchBar />
      {/* toasts de actividad en vivo */}
      <div className="pointer-events-none absolute right-3 top-14 z-10 flex w-[190px] flex-col gap-1.5">
        <div className="ma-toast flex items-center gap-2 rounded-xl border border-white/10 bg-[#14161a]/95 px-2.5 py-2 shadow-xl" style={{ animationDelay: '1s' }}>
          <span className="text-sm">🛒</span><div><p className="text-[8px] font-bold text-white">Nuevo pedido</p><p className="text-[7px] text-slate-500">hace 1 min</p></div>
        </div>
        <div className="ma-toast flex items-center gap-2 rounded-xl border border-white/10 bg-[#14161a]/95 px-2.5 py-2 shadow-xl" style={{ animationDelay: '2.4s' }}>
          <span className="text-sm">❤️</span><div><p className="text-[8px] font-bold text-white">+24 me gusta</p><p className="text-[7px] text-slate-500">esta hora</p></div>
        </div>
        <div className="ma-toast flex items-center gap-2 rounded-xl border border-white/10 bg-[#14161a]/95 px-2.5 py-2 shadow-xl" style={{ animationDelay: '3.6s' }}>
          <span className="text-sm">✨</span><div><p className="text-[8px] font-bold text-white">Tienda subida a Top</p><p className="text-[7px] text-slate-500">Ranking</p></div>
        </div>
      </div>
      <div className="ma-scroll flex flex-1 flex-col gap-2.5 overflow-hidden p-3.5 pt-2">
        <CardFeed i={0} /><CardFeed i={1} /><CardFeed i={2} /><CardFeed i={3} /><CardFeed i={4} /><CardFeed i={5} />
      </div>
      {/* contador de resultados */}
      <div className="border-t border-white/10 bg-[#0d0d12] px-4 py-1.5 text-[8px] text-slate-500">
        <span className="nums-tabular font-bold text-[#cfd5dc]">1,248</span> productos · <span className="text-emerald-400">●</span> 312 tiendas activas
      </div>
    </div>
  );
}

function EscenaCatalogo() {
  return (
    <div className="flex h-full flex-col">
      <PillNav activa="catalogo" />
      <SearchBar />
      <div className="ma-grid flex-1 overflow-hidden p-3.5 pt-2">
        <div className="grid h-full grid-cols-4 gap-2.5">
          {GRADS.map((g, i) => <CardCatalogo key={i} i={i} grad={g} />)}
        </div>
      </div>
    </div>
  );
}

function EscenaTiendas() {
  const tiendas = [
    { g: 'from-indigo-600/70 to-purple-600/50', n: 'Moda Urbana EC', c: 'Moda', p: '128 productos' },
    { g: 'from-emerald-600/70 to-teal-600/50', n: 'Tecno Shop MX', c: 'Tecnología', p: '342 productos' },
    { g: 'from-amber-600/70 to-orange-600/50', n: 'Belleza Total', c: 'Belleza', p: '89 productos' },
    { g: 'from-rose-600/70 to-pink-600/50', n: 'Deportes Pro', c: 'Deportes', p: '56 productos' },
    { g: 'from-cyan-600/70 to-sky-600/50', n: 'Hogar & Deco', c: 'Hogar', p: '203 productos' },
    { g: 'from-violet-600/70 to-fuchsia-600/50', n: 'Mascotas Felices', c: 'Mascotas', p: '74 productos' },
  ];
  return (
    <div className="flex h-full flex-col">
      <PillNav activa="socios" />
      <SearchBar />
      <div className="ma-grid flex-1 overflow-hidden p-3.5 pt-2">
        <div className="grid h-full grid-cols-3 gap-3">
          {tiendas.map((s, i) => (
            <div key={i} className="ma-card group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#14161a] p-3 transition hover:border-[#cfd5dc]/40" style={{ animationDelay: `${i * 0.07}s` }}>
              <div className="flex items-center gap-2.5">
                <span className={`h-11 w-11 shrink-0 rounded-xl bg-gradient-to-br ${s.g}`} />
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-bold text-white">{s.n}</p>
                  <p className="text-[8px] text-slate-500">{s.c} · ✓ Verificada</p>
                </div>
              </div>
              <div className="mt-2 flex flex-wrap gap-1">
                {[s.c, 'Envíos', 'Chat'].map((t) => <span key={t} className="rounded-full bg-transparent px-1.5 py-0.5 text-[7px] font-semibold text-slate-300">{t}</span>)}
              </div>
              <span className="mt-auto pt-2 text-[9px] font-bold text-[#cfd5dc]">Visitar tienda →</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function EscenaRanking() {
  const top = [
    { g: 'from-amber-400/80 to-yellow-600/60', n: 'Tecno Shop MX', v: '$2.4k', medal: '🥇' },
    { g: 'from-slate-300/70 to-slate-500/50', n: 'Moda Urbana EC', v: '$1.8k', medal: '🥈' },
    { g: 'from-amber-700/80 to-amber-900/60', n: 'Belleza Total', v: '$1.2k', medal: '🥉' },
  ];
  const resto = ['Deportes Pro', 'Hogar & Deco', 'Mascotas Felices', 'Accesorios Plus', 'Gaming Zone'];
  return (
    <div className="flex h-full flex-col">
      <PillNav activa="ranking" />
      <SearchBar />
      <div className="ma-scroll flex flex-1 flex-col gap-2 overflow-hidden p-3.5 pt-2">
        <div className="grid grid-cols-3 gap-2.5">
          {top.map((t, i) => (
            <div key={i} className={`ma-card ma-shine flex flex-col items-center gap-1.5 rounded-2xl border p-3 text-center ${i === 0 ? 'border-amber-400/40 bg-amber-400/5' : 'border-white/10 bg-[#14161a]'}`} style={{ animationDelay: `${i * 0.1}s` }}>
              <span className="text-xl">{t.medal}</span>
              <span className={`h-10 w-10 rounded-xl bg-gradient-to-br ${t.g}`} />
              <p className="truncate text-[9px] font-bold text-white">{t.n}</p>
              <p className="nums-tabular text-[10px] font-extrabold text-[#cfd5dc]">{t.v}</p>
            </div>
          ))}
        </div>
        {resto.map((n, i) => (
          <div key={i} className="ma-card flex items-center gap-3 rounded-xl border border-white/10 bg-[#14161a] px-3 py-2" style={{ animationDelay: `${0.4 + i * 0.08}s` }}>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-[10px] font-extrabold text-slate-300">{i + 4}</span>
            <span className="h-8 w-8 rounded-lg bg-gradient-to-br from-slate-600/60 to-slate-800/50" />
            <span className="flex-1 truncate text-[10px] font-bold text-white">{n}</span>
            <span className="text-[9px] font-bold text-slate-400">{(980 - i * 140)} ventas</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function EscenaPedido() {
  return (
    <div className="relative flex h-full items-center justify-center bg-[#0a0a0e]">
      {/* fondo: producto desenfocado */}
      <div className="absolute inset-0 opacity-20 blur-sm">
        <div className="grid h-full grid-cols-4 gap-3 p-6">
          {GRADS.slice(0, 8).map((g, i) => <div key={i} className={`rounded-2xl bg-gradient-to-br ${g}`} />)}
        </div>
      </div>
      {/* modal real de pedido confirmado */}
      <div className="ma-modal relative w-[380px] rounded-3xl border border-white/10 bg-[#14161a] p-6 text-white shadow-2xl">
        {/* confeti */}
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} className="ma-confeti pointer-events-none absolute left-1/2 top-10 h-1.5 w-1.5 rounded-full"
            style={{
              background: ['#34d399', '#cfd5dc', '#fbbf24', '#60a5fa', '#f472b6'][i % 5],
              ['--dx' as string]: `${(i - 7) * 22}px`,
              ['--dy' as string]: `${-30 - (i % 4) * 18}px`,
              ['--rot' as string]: `${(i * 53) % 360}deg`,
              animationDelay: `${0.9 + i * 0.05}s`,
            } as React.CSSProperties} />
        ))}
        <button className="absolute right-4 top-4 rounded-full bg-white/5 p-1.5 text-slate-400">✕</button>
        <svg className="mb-3 h-10 w-10 text-[#cfd5dc]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
        <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#cfd5dc]">Pedido guardado</p>
        <h3 className="mt-1 text-2xl font-extrabold">¡Gracias por tu pedido!</h3>
        <p className="mt-1.5 text-[10px] text-slate-300">Tu solicitud fue enviada al vendedor. Coordina el pago por WhatsApp.</p>
        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 rounded-2xl border border-white/5 bg-white/[0.02] p-3.5 text-[9px]">
          <div><dt className="text-slate-500">N° Pedido</dt><dd className="mt-0.5 font-bold">#ION-2847</dd></div>
          <div><dt className="text-slate-500">Estado</dt><dd className="mt-0.5 font-semibold text-amber-300">PENDIENTE</dd></div>
          <div className="col-span-2"><dt className="text-slate-500">Producto</dt><dd className="mt-0.5 font-semibold">Producto destacado · 1 unidad</dd></div>
          <div className="col-span-2"><dt className="text-slate-500">Entrega</dt><dd className="mt-0.5">Cliente Demo · Guayaquil, EC</dd><dd className="text-[8px] text-slate-500">Av. Principal 123 · 📱 +593 99 000 0000</dd></div>
        </dl>
      </div>
    </div>
  );
}

function EscenaChat() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2.5 border-b border-white/10 px-4 py-2.5">
        <span className="text-[10px] text-slate-500">←</span>
        <div className="h-7 w-7 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600" />
        <div><p className="text-[10px] font-bold text-white">Moda Urbana EC</p><p className="text-[7px] text-emerald-400">● en línea</p></div>
        <span className="ml-auto rounded-full bg-[#cfd5dc]/10 px-2 py-1 text-[7px] font-bold text-[#cfd5dc]">Verificada</span>
      </div>
      <div className="relative flex-1 space-y-2.5 overflow-hidden p-4">
        <div className="ma-burbuja1 ml-auto w-fit max-w-[75%] rounded-2xl rounded-br-sm border border-emerald-400/30 bg-emerald-500/15 px-3 py-2 text-[9px] text-emerald-100">Hola 👋 ¿El producto sigue disponible?</div>
        <div className="ma-burbuja2 w-fit max-w-[75%] rounded-2xl rounded-bl-sm border border-white/10 bg-white/5 px-3 py-2 text-[9px] text-slate-200">¡Hola! Sí, claro ✅ Te lo aparto <span className="ml-1 text-[7px] text-slate-500">✓✓</span></div>
        <div className="ma-burbuja3 ml-auto w-fit max-w-[75%] rounded-2xl rounded-br-sm border border-emerald-400/30 bg-emerald-500/15 px-3 py-2 text-[9px] text-emerald-100">Perfecto, ¿cómo pago? <span className="ml-1 text-[7px] text-emerald-300">✓✓</span></div>
        {/* indicador escribiendo… */}
        <div className="ma-burbuja4 ma-escribiendo flex w-fit items-center gap-1 rounded-2xl rounded-bl-sm border border-white/10 bg-white/5 px-3 py-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-slate-400" /><span className="h-1.5 w-1.5 rounded-full bg-slate-400" /><span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
        </div>
        <div className="w-fit max-w-[75%] rounded-2xl rounded-bl-sm border border-white/10 bg-white/5 px-3 py-2 text-[9px] text-slate-200">📦 Transferencia o contra entrega — tú eliges</div>
        <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2">
          <div className="flex-1 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-[8px] text-slate-500">Escribe un mensaje…</div>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-400 text-[10px] font-extrabold text-emerald-950">➤</div>
        </div>
      </div>
    </div>
  );
}

function EscenaCta() {
  return (
    <div className="relative flex h-full flex-col items-center justify-center gap-4 overflow-hidden bg-[#04050a] px-8 text-center">
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-emerald-500/15 blur-[100px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-sky-500/15 blur-[100px]" />
      {/* tarjetas de producto flotando alrededor */}
      {GRADS.slice(0, 4).map((g, i) => (
        <div key={i} className="ma-float pointer-events-none absolute hidden rounded-xl border border-white/10 bg-[#14161a] p-1.5 shadow-xl md:block"
          style={{
            width: 74, animationDelay: `${i * 0.6}s`,
            left: `${12 + i * 24}%`, top: i % 2 ? '12%' : '78%',
          }}>
          <div className={`h-10 w-full rounded-lg bg-gradient-to-br ${g}`} />
          <div className="mt-1 h-1 w-8 rounded bg-white/20" />
          <div className="mt-0.5 h-1 w-5 rounded bg-[#cfd5dc]/40" />
        </div>
      ))}
      <Image src="/logo.png" alt="IÓN MAX" width={58} height={58} className="ma-logo-pop h-14 w-14 object-contain drop-shadow-[0_0_40px_rgba(52,211,153,0.5)]" />
      <div>
        <h3 className="text-xl font-extrabold text-white sm:text-2xl">Crea tu cuenta gratis</h3>
        <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-slate-500">Empieza a vender hoy mismo</p>
      </div>
      <div className="flex w-full max-w-[280px] flex-col gap-2">
        <div className="ma-boton-cta rounded-xl bg-emerald-400 py-3 text-center text-[11px] font-extrabold uppercase tracking-wide text-emerald-950">Crear cuenta gratis</div>
        <div className="rounded-xl border border-white/15 bg-white/5 py-3 text-center text-[11px] font-bold text-slate-200">Descargar la app</div>
      </div>
      <p className="text-[9px] text-slate-600">app.ionmaxultimate.com · Disponible en América</p>
    </div>
  );
}

/* ================= CURSOR ================= */
function CursorFalso({ escena }: { escena: number }) {
  const paths: Record<number, string> = {
    1: `0%{left:78%;top:78%;transform:scale(1);opacity:0}8%{opacity:1}22%{left:50%;top:52%;transform:scale(1)}28%{transform:scale(.78)}33%{transform:scale(1)}48%{left:50%;top:63%;transform:scale(1)}54%{transform:scale(.78)}59%{transform:scale(1)}78%{left:50%;top:73%;transform:scale(1)}84%{transform:scale(.78)}89%{transform:scale(1)}100%{left:50%;top:73%;transform:scale(1);opacity:1}`,
    2: `0%{left:80%;top:85%;transform:scale(1);opacity:0}8%{opacity:1}20%{left:20%;top:42%;transform:scale(1)}26%{transform:scale(.78)}31%{transform:scale(1)}55%{left:20%;top:68%;transform:scale(1)}61%{transform:scale(.78)}66%{transform:scale(1)}100%{left:20%;top:68%;transform:scale(1);opacity:1}`,
    3: `0%{left:75%;top:80%;transform:scale(1);opacity:0}10%{opacity:1}30%{left:88%;top:16%;transform:scale(1)}38%{transform:scale(.78)}44%{transform:scale(1)}100%{left:88%;top:16%;transform:scale(1);opacity:1}`,
    4: `0%{left:80%;top:85%;transform:scale(1);opacity:0}8%{opacity:1}35%{left:82%;top:32%;transform:scale(1)}43%{transform:scale(.78)}49%{transform:scale(1)}100%{left:82%;top:32%;transform:scale(1);opacity:1}`,
    5: `0%{left:80%;top:85%;transform:scale(1);opacity:0}10%{opacity:1}30%{left:82%;top:20%;transform:scale(1)}38%{transform:scale(.78)}44%{transform:scale(1)}100%{left:82%;top:20%;transform:scale(1);opacity:1}`,
    6: `0%{left:80%;top:85%;transform:scale(1);opacity:0}12%{opacity:1}40%{left:50%;top:55%;transform:scale(1)}50%{transform:scale(.78)}56%{transform:scale(1)}100%{left:50%;top:55%;transform:scale(1);opacity:1}`,
    7: `0%{left:80%;top:85%;transform:scale(1);opacity:0}15%{opacity:1}45%{left:50%;top:88%;transform:scale(1)}55%{transform:scale(.78)}62%{transform:scale(1)}100%{left:50%;top:88%;transform:scale(1);opacity:1}`,
    8: `0%{left:80%;top:85%;transform:scale(1);opacity:0}15%{opacity:1}45%{left:50%;top:55%;transform:scale(1)}55%{transform:scale(.78)}62%{transform:scale(1)}100%{left:50%;top:55%;transform:scale(1);opacity:1}`,
  };
  if (!(escena in paths)) return null;
  const dur = ESCENAS[escena].fin - ESCENAS[escena].ini;
  return (
    <div key={escena} className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
      <style>{`@keyframes curpath{${paths[escena]}}`}</style>
      <div className="ma-cursor absolute" style={{ animation: `curpath ${dur}s linear both` }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff" stroke="#000" strokeWidth="1.5" style={{ filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.8))' }}><path d="M4 2 L4 20 L9 15 L12.5 22 L15 20.5 L11.5 14 L18 14 Z" /></svg>
        <span className="ma-ripple absolute left-1 top-1 h-8 w-8 rounded-full border-2 border-emerald-300" />
      </div>
    </div>
  );
}

/* ================= PRINCIPAL ================= */
const CAPTIONS = [
  'La marca que conecta compradores y vendedores',
  'Crea tu cuenta en segundos',
  'Red General — feed en tiempo real',
  'Catálogo en cuadros, miles de productos',
  'Tiendas verificadas en América',
  'Ranking de los mejores vendedores',
  'Pide en segundos, pago por WhatsApp',
  'Chat directo con el vendedor',
  'Únete a IÓN MAX — gratis',
];

export default function MarketAnimation() {
  const [t, setT] = useState(0);
  const [sonidoOn, setSonidoOn] = useState(false);
  const sonido = useSonido();
  const escenaRef = useRef(-1);
  const introSonada = useRef(false);
  // Modo frame (MP4): ?maframe=1 congela el RAF y expone seek manual
  const frozen = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('maframe');

  useEffect(() => {
    if (frozen) {
      (window as unknown as { __maSeek?: (v: number) => void }).__maSeek = (v: number) => setT(v);
      (window as unknown as { __maReady?: boolean }).__maReady = true;
      return;
    }
    const inicio = performance.now();
    let raf = 0;
    const tick = (now: number) => { setT(((now - inicio) / 1000) % DURACION); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [frozen]);

  const escena = escenaActual(t);

  useEffect(() => {
    if (escena === escenaRef.current) return;
    const prev = escenaRef.current;
    escenaRef.current = escena;
    if (!sonidoOn) return;
    if (prev === -1) { sonido.intro(); return; }
    sonido.whoosh();
    if (escena === 1) sonido.tipeo();
    if (escena === 2 || escena === 4 || escena === 7) sonido.pop();
    if (escena === 3 || escena === 5) sonido.click();
    if (escena === 6) sonido.success();
    if (escena === 8) sonido.fanfarra();
  }, [escena, sonido, sonidoOn]);

  const progreso = (t / DURACION) * 100;
  // En modo frame: offset dentro de la escena → delay negativo para
  // que TODAS las animaciones CSS aparezcan en su fase correcta
  const offsetEscena = Math.max(0, t - ESCENAS[escena].ini);

  const contenido = escena === 0 ? <EscenaIntro />
    : escena === 8 ? <EscenaCta />
    : escena === 1 ? <EscenaLogin />
    : escena === 6 ? <EscenaPedido />
    : escena === 7 ? <EscenaChat />
    : (
      <BrowserFrame>
        {escena === 2 && <EscenaRedGeneral />}
        {escena === 3 && <EscenaCatalogo />}
        {escena === 4 && <EscenaTiendas />}
        {escena === 5 && <EscenaRanking />}
      </BrowserFrame>
    );

  return (
    <div className="relative" suppressHydrationWarning>
      {frozen && (
        <style>{`.ma-escena,.ma-escena *,.ma-cursor,.ma-wipe{animation-delay:-${offsetEscena.toFixed(3)}s !important}`}</style>
      )}
      <style>{`
        @keyframes ma-logo-pop{0%{transform:scale(.3) rotate(-10deg);opacity:0}60%{transform:scale(1.15) rotate(3deg);opacity:1}100%{transform:scale(1) rotate(0);opacity:1}}
        @keyframes ma-titulo{0%{transform:translateY(110%);opacity:0}100%{transform:translateY(0);opacity:1}}
        @keyframes ma-sub{0%{opacity:0;letter-spacing:.7em}100%{opacity:1;letter-spacing:.45em}}
        @keyframes ma-linea{0%{transform:scaleX(0)}100%{transform:scaleX(1)}}
        @keyframes ma-particula{0%,100%{opacity:0;transform:translateY(0)}50%{opacity:.9;transform:translateY(-14px)}}
        @keyframes ma-aurora1{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(40px,30px) scale(1.15)}}
        @keyframes ma-aurora2{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(-40px,-20px) scale(1.1)}}
        @keyframes ma-scroll{0%{transform:translateY(0)}100%{transform:translateY(-40%)}}
        @keyframes ma-grid{0%{transform:scale(.88);opacity:0}100%{transform:scale(1);opacity:1}}
        @keyframes ma-card{0%{transform:translateY(16px);opacity:0}100%{transform:translateY(0);opacity:1}}
        @keyframes ma-boton{0%{transform:scale(.7);opacity:0}60%{transform:scale(1.06)}100%{transform:scale(1);opacity:1}}
        @keyframes ma-modal{0%{transform:translateY(140%) scale(.9);opacity:0}70%{transform:translateY(-4%) scale(1.02)}100%{transform:translateY(0) scale(1);opacity:1}}
        @keyframes ma-push{0%{transform:translateX(100%)}100%{transform:translateX(0)}}
        @keyframes ma-burbuja{0%{transform:translateY(14px) scale(.9);opacity:0}100%{transform:translateY(0) scale(1);opacity:1}}
        @keyframes ma-ripple{0%,100%{opacity:0;transform:translate(-50%,-50%) scale(.4)}50%{opacity:.9;transform:translate(-50%,-50%) scale(1.1)}}
        @keyframes ma-fadein{0%{opacity:0;transform:translateY(12px)}100%{opacity:1;transform:translateY(0)}}
        @keyframes ma-glow{0%,100%{opacity:.45}50%{opacity:1}}
        @keyframes ma-cam{0%{transform:scale(1) translate(0,0)}100%{transform:scale(1.045) translate(-0.6%,-0.8%)}}
        @keyframes ma-wipe{0%{transform:translateX(-110%) skewX(-12deg)}100%{transform:translateX(240%) skewX(-12deg)}}
        @keyframes ma-toast{0%{transform:translateX(120%);opacity:0}12%{transform:translateX(0);opacity:1}82%{transform:translateX(0);opacity:1}100%{transform:translateX(120%);opacity:0}}
        @keyframes ma-likepop{0%{transform:scale(1)}40%{transform:scale(1.5)}100%{transform:scale(1)}}
        @keyframes ma-press{0%,100%{transform:scale(1)}50%{transform:scale(.93)}}
        @keyframes ma-confeti{0%{transform:translate(0,0) rotate(0);opacity:1}100%{transform:translate(var(--dx),var(--dy)) rotate(var(--rot));opacity:0}}
        @keyframes ma-escribiendo{0%,60%,100%{transform:translateY(0);opacity:.4}30%{transform:translateY(-3px);opacity:1}}
        @keyframes ma-float{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-12px) rotate(2deg)}}
        @keyframes ma-shine{0%{transform:translateX(-120%) skewX(-20deg)}100%{transform:translateX(240%) skewX(-20deg)}}
        @keyframes ma-pulse-soft{0%,100%{opacity:.5}50%{opacity:1}}
        .ma-logo-pop{animation:ma-logo-pop 1.3s cubic-bezier(.2,1.4,.4,1) both}
        .ma-titulo{animation:ma-titulo 1s cubic-bezier(.2,1.2,.3,1) .5s both}
        .ma-subtitulo{animation:ma-sub 1.1s ease 1s both}
        .ma-linea{animation:ma-linea 1.2s ease 1.4s both,ma-glow 2.5s ease-in-out infinite}
        .ma-particula{animation:ma-particula 2.8s ease-in-out infinite}
        .ma-aurora1{animation:ma-aurora1 7s ease-in-out infinite}
        .ma-aurora2{animation:ma-aurora2 8s ease-in-out infinite}
        .ma-scroll{animation:ma-scroll 5s linear infinite}
        .ma-grid{animation:ma-grid .7s cubic-bezier(.2,1.2,.3,1) both}
        .ma-card{animation:ma-card .5s cubic-bezier(.2,1,.3,1) both}
        .ma-campo{animation:ma-card .5s ease .4s both}
        .ma-campo2{animation:ma-card .5s ease .6s both}
        .ma-boton-login{animation:ma-boton .6s cubic-bezier(.2,1.4,.4,1) .8s both}
        .ma-tipeado{animation:ma-card .4s ease .5s both}
        .ma-boton-cta{animation:ma-boton .7s cubic-bezier(.2,1.4,.4,1) both,ma-glow 2s ease-in-out 1s infinite}
        .ma-modal{animation:ma-modal .7s cubic-bezier(.2,1.2,.3,1) .5s both}
        .ma-burbuja1{animation:ma-burbuja .6s ease .4s both}
        .ma-burbuja2{animation:ma-burbuja .6s ease 1.2s both}
        .ma-burbuja3{animation:ma-burbuja .6s ease 2s both}
        .ma-burbuja4{animation:ma-burbuja .6s ease 2.8s both}
        .ma-cursor{position:absolute;left:0;top:0;will-change:left,top}
        .ma-ripple{animation:ma-ripple 1.6s ease-in-out infinite;opacity:0}
        .ma-caption{animation:ma-fadein .5s ease both}
        .ma-escena{animation:ma-fadein .35s ease both}
        .ma-vineta{background:radial-gradient(ellipse at center,transparent 50%,rgba(0,0,0,.55) 100%)}
        .ma-browser{animation:ma-card .6s cubic-bezier(.2,1,.3,1) both}
        .ma-cam{animation:ma-cam 10s ease-in-out infinite alternate}
        .ma-wipe{animation:ma-wipe .55s cubic-bezier(.6,0,.3,1) both}
        .ma-toast{animation:ma-toast 3.4s ease both}
        .ma-likepop{animation:ma-likepop .45s cubic-bezier(.2,1.6,.4,1) both}
        .ma-press{animation:ma-press .18s ease both}
        .ma-confeti{animation:ma-confeti 1s cubic-bezier(.1,.8,.3,1) both}
        .ma-escribiendo span{animation:ma-escribiendo 1.2s ease-in-out infinite}
        .ma-escribiendo span:nth-child(2){animation-delay:.15s}
        .ma-escribiendo span:nth-child(3){animation-delay:.3s}
        .ma-float{animation:ma-float 4s ease-in-out infinite}
        .ma-pulse-soft{animation:ma-pulse-soft 2.4s ease-in-out infinite}
        .ma-shine{position:relative;overflow:hidden}
        .ma-shine::after{content:'';position:absolute;top:0;bottom:0;width:40%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.14),transparent);animation:ma-shine 2.8s ease-in-out infinite}
      `}</style>

      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#04050a] shadow-[0_40px_120px_rgba(0,0,0,0.8)]">
        {!frozen && (
        <button type="button" onClick={() => { sonido.asegurar(); setSonidoOn((v) => { const nv = !v; if (nv) sonido.intro(); return nv; }); }}
          className="absolute left-4 top-4 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/70 text-sm backdrop-blur transition hover:scale-110 hover:bg-black/90" aria-label="Sonido">
          {sonidoOn ? '🔊' : '🔇'}
        </button>
        )}

        <div className="relative aspect-video w-full overflow-hidden">
          {/* auroras ambientales detrás del browser */}
          <div className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-emerald-500/10 blur-[100px] ma-aurora1" />
          <div className="pointer-events-none absolute -right-24 bottom-1/4 h-72 w-72 rounded-full bg-sky-500/10 blur-[100px] ma-aurora2" />
          <div className="pointer-events-none absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.9) 1px,transparent 1px)', backgroundSize: '3px 3px' }} />
          <div className="ma-cam absolute inset-0">
            <div key={escena} className="ma-escena absolute inset-0">
              <div className="flex h-full items-center justify-center p-3 sm:p-5">
                <div className="h-full w-full max-w-6xl">{contenido}</div>
              </div>
            </div>
          </div>
          {/* barrido de transición cinematográfico */}
          <div key={`wipe-${escena}`} className="ma-wipe pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent" />
          <CursorFalso escena={escena} />
          <div className="ma-vineta pointer-events-none absolute inset-0" />
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-6 pb-4 pt-10 text-center">
          <p key={`cap-${escena}`} className="ma-caption text-sm font-semibold tracking-wide text-slate-100 sm:text-base">{CAPTIONS[escena]}</p>
        </div>
        <div className="absolute left-0 right-0 top-0 z-30 h-1 bg-white/10">
          <div className="h-full bg-gradient-to-r from-emerald-400 to-teal-300 transition-[width] duration-100" style={{ width: `${progreso}%` }} />
        </div>
        <div className="absolute right-4 top-4 z-30 flex gap-1">
          {ESCENAS.map((_, i) => <span key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === escena ? 'w-4 bg-emerald-400' : 'w-1.5 bg-white/25'}`} />)}
        </div>
      </div>
    </div>
  );
}
