'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';

/* ============================================================
   MARKET ANIMATION — promo cinematográfica PC (~32s)
   Formato 16:9, cursor animado que navega la app real,
   sonido sintetizado con Web Audio (intro riser, whoosh,
   clicks, tipeo, éxito). CERO archivos de audio/video.
   ============================================================ */

const DURACION = 32;
const ESCENAS = [
  { ini: 0,    fin: 3.5  },  // 0. Intro cinematográfica
  { ini: 3.5,  fin: 8    },  // 1. Browser + login
  { ini: 8,    fin: 13   },  // 2. Feed lista + like
  { ini: 13,   fin: 17   },  // 3. Grid view
  { ini: 17,   fin: 21   },  // 4. Tiendas → tienda
  { ini: 21,   fin: 25   },  // 5. Compra → éxito
  { ini: 25,   fin: 28.5 },  // 6. Chat / mensajes
  { ini: 28.5, fin: 32   },  // 7. CTA final
];

function escenaActual(t: number): number {
  const idx = ESCENAS.findIndex((e) => t >= e.ini && t < e.fin);
  return idx === -1 ? ESCENAS.length - 1 : idx;
}

/* ================= SONIDO — Web Audio ================= */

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

  const nota = useCallback((freq: number, t0: number, dur: number, vol: number, type: OscillatorType = 'sine') => {
    const ctx = ctxRef.current!, master = masterRef.current!;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g); g.connect(master);
    osc.start(t0); osc.stop(t0 + dur + 0.05);
  }, []);

  const intro = useCallback(() => {
    asegurar();
    const ctx = ctxRef.current!, master = masterRef.current!;
    // riser: barrido ascendente + swell de ruido
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(80, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(700, ctx.currentTime + 2.6);
    const filtro = ctx.createBiquadFilter();
    filtro.type = 'lowpass';
    filtro.frequency.setValueAtTime(300, ctx.currentTime);
    filtro.frequency.exponentialRampToValueAtTime(4000, ctx.currentTime + 2.6);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 2.2);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 3);
    osc.connect(filtro); filtro.connect(g); g.connect(master);
    osc.start(); osc.stop(ctx.currentTime + 3.1);
    // swell de ruido
    const dur = 2.8;
    const buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(i / d.length, 2);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const ng = ctx.createGain(); ng.gain.value = 0.12;
    src.connect(ng); ng.connect(master); src.start();
  }, [asegurar]);

  const whoosh = useCallback(() => {
    asegurar();
    const ctx = ctxRef.current!, master = masterRef.current!;
    const dur = 0.45;
    const buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass'; f.Q.value = 1.2;
    f.frequency.setValueAtTime(300, ctx.currentTime);
    f.frequency.exponentialRampToValueAtTime(3400, ctx.currentTime + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.28, ctx.currentTime + 0.07);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    src.connect(f); f.connect(g); g.connect(master); src.start();
  }, [asegurar]);

  const click = useCallback(() => {
    asegurar();
    const ctx = ctxRef.current!, master = masterRef.current!;
    nota(880, ctx.currentTime, 0.07, 0.2, 'triangle');
    nota(1400, ctx.currentTime + 0.01, 0.05, 0.1, 'sine');
  }, [asegurar, nota]);

  const tipeo = useCallback(() => {
    asegurar();
    const ctx = ctxRef.current!;
    for (let i = 0; i < 4; i++) nota(1800 + Math.random() * 400, ctx.currentTime + i * 0.05, 0.03, 0.05, 'square');
  }, [asegurar, nota]);

  const pop = useCallback(() => {
    asegurar();
    const ctx = ctxRef.current!;
    nota(500, ctx.currentTime, 0.09, 0.18, 'sine');
    nota(750, ctx.currentTime + 0.05, 0.12, 0.14, 'sine');
  }, [asegurar, nota]);

  const success = useCallback(() => {
    asegurar();
    const ctx = ctxRef.current!;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => nota(f, ctx.currentTime + i * 0.1, 0.7, 0.2));
  }, [asegurar, nota]);

  const fanfarra = useCallback(() => {
    asegurar();
    const ctx = ctxRef.current!;
    [392, 523.25, 659.25, 783.99].forEach((f, i) => {
      nota(f, ctx.currentTime + i * 0.12, 0.9, 0.18);
      nota(f / 2, ctx.currentTime + i * 0.12, 0.9, 0.1, 'triangle');
    });
  }, [asegurar, nota]);

  return { asegurar, intro, whoosh, click, tipeo, pop, success, fanfarra };
}

/* ================= COMPONENTES UI ================= */

const CARD = 'overflow-hidden rounded-2xl border border-white/10 bg-[#14161a] shadow-lg';

function GranoFondo() {
  return (
    <div className="pointer-events-none absolute inset-0 opacity-[0.05]"
      style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)', backgroundSize: '3px 3px' }} />
  );
}

/* --- 0. Intro --- */
function EscenaIntro() {
  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden bg-[#04050a] px-8 text-center">
      {/* auroras */}
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-emerald-500/15 blur-[120px] ma-aurora1" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-sky-500/15 blur-[120px] ma-aurora2" />
      {/* partículas */}
      {Array.from({ length: 18 }).map((_, i) => (
        <span key={i} className="ma-particula absolute h-1 w-1 rounded-full bg-emerald-300/60"
          style={{ left: `${8 + (i * 47) % 84}%`, top: `${10 + (i * 31) % 80}%`, animationDelay: `${(i % 9) * 0.35}s` }} />
      ))}
      <div className="ma-logo-pop relative mb-6">
        <div className="absolute -inset-12 animate-pulse rounded-full bg-emerald-400/20 blur-3xl" />
        <Image src="/logo.png" alt="IÓN MAX" width={130} height={130} className="relative h-28 w-28 object-contain drop-shadow-[0_0_60px_rgba(52,211,153,0.55)]" priority />
      </div>
      <h2 className="ma-titulo titulo-display bg-gradient-to-r from-white via-emerald-200 to-white bg-clip-text text-5xl font-extrabold tracking-[0.22em] text-transparent sm:text-6xl">
        IÓN MAX
      </h2>
      <p className="ma-subtitulo mt-4 text-sm font-semibold uppercase tracking-[0.45em] text-slate-400 sm:text-base">
        El mercado que conecta continentes
      </p>
      <div className="ma-linea mt-6 h-px w-56 bg-gradient-to-r from-transparent via-emerald-400/80 to-transparent" />
    </div>
  );
}

/* --- Browser frame PC --- */
function BrowserFrame({ children, url = 'app.ionmaxultimate.com' }: { children: React.ReactNode; url?: string }) {
  return (
    <div className="ma-browser w-full overflow-hidden rounded-xl border border-white/15 bg-[#0d0d12] shadow-[0_35px_100px_rgba(0,0,0,0.8)]">
      {/* chrome del navegador */}
      <div className="flex items-center gap-3 border-b border-white/10 bg-[#14161a] px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="flex items-center gap-1.5 rounded-md bg-black/50 px-3 py-1 text-[9px] font-medium text-slate-400">
            <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
            {url}
          </div>
        </div>
        <div className="w-10" />
      </div>
      {/* navbar de la app (desktop) */}
      <div className="flex items-center gap-4 border-b border-white/10 bg-[#101014] px-5 py-3">
        <div className="flex items-center gap-2">
          <Image src="/logo.png" alt="" width={26} height={26} className="h-6 w-6 object-contain" />
          <span className="text-[11px] font-extrabold tracking-wider text-white">IÓN MAX</span>
        </div>
        <div className="hidden flex-1 items-center rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-[9px] text-slate-500 sm:flex">🔍 Buscar productos, tiendas, marcas…</div>
        <div className="ml-auto flex items-center gap-2.5">
          <span className="rounded-lg bg-[#cfd5dc] px-3 py-1.5 text-[9px] font-extrabold text-[#111318]">Vende con IÓN MAX</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 text-[9px] font-bold text-white">U</span>
        </div>
      </div>
      <div className="relative h-[430px] overflow-hidden bg-[#0a0a0e]">{children}</div>
    </div>
  );
}

/* --- 1. Login --- */
function EscenaLogin() {
  return (
    <div className="flex h-full items-center justify-center bg-[#0a0a0e]">
      <div className="ma-card w-[320px] rounded-2xl border border-white/10 bg-[#14161a] p-6 shadow-2xl">
        <div className="flex flex-col items-center gap-2 text-center">
          <Image src="/logo.png" alt="" width={46} height={46} className="h-11 w-11 object-contain" />
          <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-emerald-300">Acceso seguro</p>
          <h3 className="text-lg font-extrabold text-white">Crear cuenta gratis</h3>
          <div className="flex flex-wrap justify-center gap-x-2.5 gap-y-1 text-[8px] font-semibold text-slate-400">
            <span className="text-emerald-400">✓</span> Tiendas verificadas
            <span className="text-emerald-400">✓</span> Envíos
            <span className="text-emerald-400">✓</span> Soporte
          </div>
        </div>
        <div className="mt-4 space-y-2">
          <div className="ma-campo rounded-lg border border-white/10 bg-black px-3.5 py-2.5">
            <span className="ma-tipeado block truncate text-[10px] text-slate-300">comprador@email.com</span>
            <span className="text-[8px] text-slate-600">Correo electrónico</span>
          </div>
          <div className="ma-campo2 rounded-lg border border-white/10 bg-black px-3.5 py-2.5">
            <span className="text-[10px] text-slate-300">••••••••••</span>
            <span className="text-[8px] text-slate-600">Contraseña</span>
          </div>
          <div className="ma-boton-login rounded-lg bg-emerald-400 py-2.5 text-center text-[10px] font-extrabold uppercase tracking-wide text-emerald-950">
            Continuar gratis
          </div>
          <p className="pt-1 text-center text-[8px] text-slate-500">¿Ya tienes cuenta? <span className="font-semibold text-emerald-300">Iniciar sesión</span></p>
        </div>
      </div>
    </div>
  );
}

/* --- 2. Feed lista con like animado --- */
function TarjetaFeed({ i, liked }: { i: number; liked?: boolean }) {
  const grads = [
    'from-violet-600/60 to-fuchsia-600/40',
    'from-sky-600/60 to-blue-600/40',
    'from-emerald-600/60 to-teal-600/40',
    'from-amber-600/60 to-orange-600/40',
    'from-rose-600/60 to-pink-600/40',
    'from-cyan-600/60 to-sky-600/40',
  ];
  return (
    <article className={`${CARD} ma-card flex gap-3.5 p-3.5`} style={{ animationDelay: `${i * 0.12}s` }}>
      <div className={`relative h-[110px] w-[110px] shrink-0 overflow-hidden rounded-xl bg-gradient-to-br ${grads[i % 6]}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.3),transparent_60%)]" />
        {i % 3 === 0 && <span className="absolute left-1.5 top-1.5 rounded-full bg-rose-500 px-2 py-0.5 text-[8px] font-extrabold text-white">OFERTA</span>}
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-[12px] font-bold text-white">Producto destacado #{i + 1}</p>
            <div className="mt-0.5 flex items-center gap-1.5">
              <span className="h-4 w-4 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600" />
              <span className="truncate text-[9px] text-slate-400">Tienda Verificada</span>
              <span className="text-[8px] text-sky-400">✓</span>
            </div>
          </div>
          <span className={`nums-tabular text-lg font-extrabold ${i % 3 === 0 ? 'text-[#cfd5dc]' : 'text-white'}`}>${(19.99 + i * 7.5).toFixed(2)}</span>
        </div>
        <p className="mt-1 line-clamp-2 text-[9px] leading-relaxed text-slate-500">Descripción breve del producto con detalles de calidad y envío disponible.</p>
        <div className="mt-auto flex items-center justify-between pt-1">
          <div className="flex items-center gap-1">
            <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[8px] text-slate-400">★ 4.{8 + (i % 2)}</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[8px] text-slate-400">{12 + i * 7} vendidos</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className={`ma-like flex h-6 w-6 items-center justify-center rounded-full border text-[9px] transition-colors ${liked ? 'border-red-400/50 bg-red-500/20 text-red-400' : 'border-white/15 bg-white/5 text-slate-400'}`}>
              {liked ? '♥' : '♡'}
            </span>
            <span className="flex h-6 items-center justify-center rounded-full border border-white/15 bg-white/5 px-2 text-[8px] text-slate-300">↗</span>
            <span className="flex h-6 items-center justify-center rounded-full bg-emerald-400 px-3 text-[8px] font-extrabold uppercase text-emerald-950">Pedir</span>
          </div>
        </div>
      </div>
    </article>
  );
}

function EscenaFeed() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2.5 px-4 pt-3">
        <div className="flex h-7 flex-1 items-center rounded-lg border border-white/10 bg-white/5 px-3 text-[9px] text-slate-500">🔍 Buscar…</div>
        <span className="rounded-lg bg-emerald-400/20 px-2.5 py-1.5 text-[8px] font-bold text-emerald-300">Inicio</span>
        <span className="rounded-lg bg-white/5 px-2.5 py-1.5 text-[8px] font-semibold text-slate-500">Siguiendo</span>
      </div>
      <div className="ma-scroll flex flex-1 flex-col gap-2.5 overflow-hidden p-3.5 pt-2">
        <TarjetaFeed i={0} liked />
        <TarjetaFeed i={1} />
        <TarjetaFeed i={2} liked />
        <TarjetaFeed i={3} />
        <TarjetaFeed i={4} liked />
        <TarjetaFeed i={5} />
      </div>
    </div>
  );
}

/* --- 3. Grid --- */
function EscenaGrid() {
  const grads = ['from-violet-600/60 to-fuchsia-600/40', 'from-sky-600/60 to-blue-600/40', 'from-emerald-600/60 to-teal-600/40', 'from-amber-600/60 to-orange-600/40', 'from-rose-600/60 to-pink-600/40', 'from-cyan-600/60 to-sky-600/40', 'from-indigo-600/60 to-purple-600/40', 'from-lime-600/60 to-green-600/40'];
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-4 pt-3">
        <div className="flex items-center gap-2">
          <span className="rounded-lg bg-white/5 px-2.5 py-1.5 text-[8px] font-semibold text-slate-500">☰</span>
          <span className="rounded-lg bg-emerald-400/20 px-2.5 py-1.5 text-[8px] font-bold text-emerald-300">⊞ Cuadros</span>
        </div>
        <span className="text-[9px] font-bold text-slate-400">Explorar catálogo</span>
      </div>
      <div className="ma-grid flex-1 overflow-hidden p-3.5 pt-2">
        <div className="grid h-full grid-cols-4 gap-2.5">
          {grads.map((g, i) => (
            <div key={i} className={`${CARD} ma-card overflow-hidden`} style={{ animationDelay: `${i * 0.07}s` }}>
              <div className={`relative h-[86px] bg-gradient-to-br ${g}`}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_60%)]" />
                {i % 4 === 0 && <span className="absolute left-1 top-1 rounded-full bg-rose-500 px-1.5 py-0.5 text-[7px] font-extrabold text-white">-30%</span>}
              </div>
              <div className="space-y-1 p-2">
                <div className="h-1.5 w-3/4 rounded bg-white/15" />
                <div className="flex items-center justify-between">
                  <span className="nums-tabular text-[10px] font-extrabold text-[#cfd5dc]">${(15 + i * 6).toFixed(2)}</span>
                  <span className="text-[7px] text-slate-500">★4.9</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* --- 4. Tiendas → tienda --- */
function EscenaTiendas() {
  return (
    <div className="flex h-full flex-col">
      <div className="px-4 pt-3">
        <p className="text-[13px] font-extrabold text-white">Tiendas verificadas</p>
        <p className="text-[8px] text-slate-500">Vende y compra con confianza en toda América</p>
      </div>
      <div className="ma-scroll mt-2 grid flex-1 grid-cols-2 content-start gap-2.5 overflow-hidden px-3.5">
        {[
          { g: 'from-indigo-600/70 to-purple-600/50', n: 'Moda Urbana EC', p: '128 productos', c: 'COP' },
          { g: 'from-emerald-600/70 to-teal-600/50', n: 'Tecno Shop MX', p: '342 productos', c: 'MXN' },
          { g: 'from-amber-600/70 to-orange-600/50', n: 'Belleza Total', p: '89 productos', c: 'USD' },
          { g: 'from-rose-600/70 to-pink-600/50', n: 'Deportes Pro', p: '56 productos', c: 'ARS' },
          { g: 'from-cyan-600/70 to-sky-600/50', n: 'Hogar & Deco', p: '203 productos', c: 'PEN' },
          { g: 'from-violet-600/70 to-fuchsia-600/50', n: 'Mascotas Felices', p: '74 productos', c: 'CLP' },
        ].map((s, i) => (
          <div key={i} className={`${CARD} ma-card flex items-center gap-2.5 p-2.5`} style={{ animationDelay: `${i * 0.08}s` }}>
            <div className={`h-10 w-10 shrink-0 rounded-xl bg-gradient-to-br ${s.g}`} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[10px] font-bold text-white">{s.n}</p>
              <p className="text-[7px] text-slate-500">✓ {s.p}</p>
            </div>
            <span className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-2 py-1 text-[7px] font-bold text-emerald-300">{s.c}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function EscenaTienda() {
  return (
    <div className="flex h-full flex-col">
      <div className="relative h-[100px] bg-gradient-to-r from-indigo-700/80 via-purple-700/60 to-pink-700/50">
        <div className="absolute -bottom-4 left-4 flex items-end gap-2.5">
          <div className="h-14 w-14 rounded-2xl border-[3px] border-[#0a0a0e] bg-gradient-to-br from-[#cfd5dc] to-amber-600" />
          <div className="mb-1">
            <p className="text-[12px] font-extrabold text-white">Moda Urbana EC</p>
            <p className="text-[8px] text-emerald-300">✓ Tienda verificada · Quito, EC</p>
          </div>
        </div>
        <div className="absolute right-4 top-2.5 flex gap-1.5">
          <span className="rounded-lg border border-white/20 bg-black/30 px-2.5 py-1.5 text-[8px] font-bold text-white backdrop-blur">Mensaje</span>
          <span className="rounded-lg bg-emerald-400 px-2.5 py-1.5 text-[8px] font-extrabold text-emerald-950">Seguir</span>
        </div>
      </div>
      <div className="mt-8 grid flex-1 grid-cols-3 content-start gap-2.5 px-3.5">
        {['from-fuchsia-600/60 to-purple-600/40', 'from-sky-600/60 to-indigo-600/40', 'from-amber-600/60 to-orange-600/40', 'from-emerald-600/60 to-teal-600/40', 'from-rose-600/60 to-pink-600/40', 'from-cyan-600/60 to-sky-600/40'].map((g, i) => (
          <div key={i} className={`${CARD} ma-card overflow-hidden`} style={{ animationDelay: `${0.3 + i * 0.08}s` }}>
            <div className={`h-[74px] bg-gradient-to-br ${g}`} />
            <div className="space-y-1 p-1.5">
              <div className="h-1.5 w-3/4 rounded bg-white/15" />
              <span className="nums-tabular block text-[9px] font-extrabold text-[#cfd5dc]">${(25 + i * 8).toFixed(2)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* --- 5. Compra --- */
function EscenaCompra() {
  return (
    <div className="relative flex h-full">
      {/* producto izquierdo */}
      <div className="flex w-[46%] flex-col justify-center gap-3 border-r border-white/10 p-5">
        <div className="relative h-[150px] overflow-hidden rounded-2xl bg-gradient-to-br from-fuchsia-600/60 to-purple-600/40">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.3),transparent_60%)]" />
          <span className="absolute left-2 top-2 rounded-full bg-rose-500 px-2 py-0.5 text-[8px] font-extrabold text-white">OFERTA</span>
        </div>
        <div>
          <p className="text-[13px] font-extrabold text-white">Producto destacado</p>
          <p className="text-[9px] text-slate-500">Moda Urbana EC · ⭐ 4.9 (214)</p>
        </div>
        <div className="flex items-end gap-2">
          <span className="nums-tabular text-2xl font-extrabold text-[#cfd5dc]">$45.00</span>
          <span className="mb-1 text-[10px] text-slate-500 line-through">$60.00</span>
        </div>
        <div className="flex gap-2">
          <div className="ma-boton-carrito flex-1 rounded-lg bg-emerald-400 py-2 text-center text-[9px] font-extrabold uppercase text-emerald-950">Añadir al carrito</div>
          <div className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-[9px] font-bold text-white">♡</div>
        </div>
      </div>
      {/* checkout derecho */}
      <div className="flex flex-1 flex-col justify-center gap-2.5 p-5">
        <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Tu pedido</p>
        <div className={`${CARD} flex items-center gap-2.5 p-2.5`}>
          <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-fuchsia-600/60 to-purple-600/40" />
          <div className="flex-1"><p className="text-[9px] font-bold text-white">Producto destacado</p><p className="text-[7px] text-slate-500">Cant: 1</p></div>
          <span className="nums-tabular text-[10px] font-extrabold text-[#cfd5dc]">$45.00</span>
        </div>
        <div className={`${CARD} space-y-1 p-2.5 text-[9px]`}>
          <div className="flex justify-between"><span className="text-slate-400">Subtotal</span><span className="text-white">$45.00</span></div>
          <div className="flex justify-between"><span className="text-slate-400">Envío</span><span className="text-emerald-300">Gratis</span></div>
          <div className="flex justify-between border-t border-white/10 pt-1 font-extrabold"><span className="text-white">Total</span><span className="nums-tabular text-[#cfd5dc]">$45.00</span></div>
        </div>
        <div className="ma-boton-confirmar rounded-lg bg-emerald-400 py-2 text-center text-[9px] font-extrabold uppercase text-emerald-950">Confirmar pedido</div>
        <p className="text-center text-[7px] text-slate-600">Pago coordinado por WhatsApp · Seguro</p>
      </div>
      {/* modal éxito */}
      <div className="ma-modal absolute inset-x-[18%] top-[30%] rounded-2xl border border-emerald-400/30 bg-[#101016] p-5 text-center shadow-2xl">
        <div className="ma-check mx-auto mb-2.5 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
        </div>
        <p className="text-[13px] font-extrabold text-white">¡Pedido enviado!</p>
        <p className="mt-1 text-[8px] leading-relaxed text-slate-400">El vendedor fue notificado.<br/>Coordina el pago por WhatsApp.</p>
      </div>
    </div>
  );
}

/* --- 6. Chat --- */
function EscenaChat() {
  return (
    <div className="flex h-full flex-col">
      {/* header chat */}
      <div className="flex items-center gap-2.5 border-b border-white/10 px-4 py-2.5">
        <span className="text-[10px] text-slate-500">←</span>
        <div className="h-7 w-7 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600" />
        <div>
          <p className="text-[10px] font-bold text-white">Moda Urbana EC</p>
          <p className="text-[7px] text-emerald-400">● en línea</p>
        </div>
      </div>
      {/* burbujas */}
      <div className="relative flex-1 space-y-2.5 overflow-hidden p-4">
        <div className="ma-burbuja1 ma-burbuja ml-auto w-fit max-w-[75%] rounded-2xl rounded-br-sm border border-emerald-400/30 bg-emerald-500/15 px-3 py-2 text-[9px] text-emerald-100">
          Hola 👋 ¿El producto sigue disponible?
        </div>
        <div className="ma-burbuja2 w-fit max-w-[75%] rounded-2xl rounded-bl-sm border border-white/10 bg-white/5 px-3 py-2 text-[9px] text-slate-200">
          ¡Hola! Sí, claro ✅ Te lo aparto
        </div>
        <div className="ma-burbuja3 ml-auto w-fit max-w-[75%] rounded-2xl rounded-br-sm border border-emerald-400/30 bg-emerald-500/15 px-3 py-2 text-[9px] text-emerald-100">
          Perfecto, ¿cómo pago?
        </div>
        <div className="ma-burbuja4 w-fit max-w-[75%] rounded-2xl rounded-bl-sm border border-white/10 bg-white/5 px-3 py-2 text-[9px] text-slate-200">
          📦 Transferencia o contra entrega — tú eliges
        </div>
        {/* input */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2">
          <div className="flex-1 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-[8px] text-slate-500">Escribe un mensaje…</div>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-400 text-[10px] font-extrabold text-emerald-950">➤</div>
        </div>
      </div>
    </div>
  );
}

/* --- 7. CTA --- */
function EscenaCta() {
  return (
    <div className="relative flex h-full flex-col items-center justify-center gap-5 overflow-hidden bg-[#04050a] px-8 text-center">
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-emerald-500/15 blur-[100px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-sky-500/15 blur-[100px]" />
      <Image src="/logo.png" alt="IÓN MAX" width={60} height={60} className="ma-logo-pop h-14 w-14 object-contain drop-shadow-[0_0_40px_rgba(52,211,153,0.5)]" />
      <div>
        <h3 className="text-xl font-extrabold text-white sm:text-2xl">Crea tu cuenta gratis</h3>
        <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-slate-500">Empieza a vender hoy mismo</p>
      </div>
      <div className="flex w-full max-w-[280px] flex-col gap-2">
        <div className="ma-boton-cta rounded-xl bg-emerald-400 py-3 text-center text-[11px] font-extrabold uppercase tracking-wide text-emerald-950">Crear cuenta gratis</div>
        <div className="rounded-xl border border-white/15 bg-white/5 py-3 text-center text-[11px] font-bold text-slate-200">Descargar la app</div>
      </div>
      <p className="text-[9px] text-slate-600">app.ionmaxultimate.com · Disponible en toda América</p>
    </div>
  );
}

/* ================= CURSOR FALSO ================= */

function CursorFalso({ escena }: { escena: number }) {
  // paths por escena (left/top %) — cada keyframe set dura lo que dura la escena
  const paths: Record<number, string> = {
    // escena 1 login: entra → email → password → botón
    1: `
      0% { left: 78%; top: 78%; transform: scale(1); opacity: 0 }
      8% { opacity: 1 }
      22% { left: 50%; top: 52%; transform: scale(1) }
      28% { transform: scale(0.78) }
      33% { transform: scale(1) }
      48% { left: 50%; top: 63%; transform: scale(1) }
      54% { transform: scale(0.78) }
      59% { transform: scale(1) }
      78% { left: 50%; top: 73%; transform: scale(1) }
      84% { transform: scale(0.78) }
      89% { transform: scale(1) }
      100% { left: 50%; top: 73%; transform: scale(1); opacity: 1 }
    `,
    // escena 2 feed: entra → baja → like del card 1 → like card 3
    2: `
      0% { left: 80%; top: 85%; transform: scale(1); opacity: 0 }
      8% { opacity: 1 }
      20% { left: 24%; top: 38%; transform: scale(1) }
      26% { transform: scale(0.78) }
      31% { transform: scale(1) }
      55% { left: 24%; top: 66%; transform: scale(1) }
      61% { transform: scale(0.78) }
      66% { transform: scale(1) }
      100% { left: 24%; top: 66%; transform: scale(1); opacity: 1 }
    `,
    // escena 3 grid: mueve al toggle de vista
    3: `
      0% { left: 75%; top: 80%; transform: scale(1); opacity: 0 }
      10% { opacity: 1 }
      30% { left: 82%; top: 14%; transform: scale(1) }
      38% { transform: scale(0.78) }
      44% { transform: scale(1) }
      100% { left: 82%; top: 14%; transform: scale(1); opacity: 1 }
    `,
    // escena 4 tiendas→tienda: baja por lista → clic Visitar
    4: `
      0% { left: 80%; top: 85%; transform: scale(1); opacity: 0 }
      8% { opacity: 1 }
      30% { left: 78%; top: 30%; transform: scale(1) }
      40% { transform: scale(0.78) }
      46% { transform: scale(1) }
      100% { left: 78%; top: 30%; transform: scale(1); opacity: 1 }
    `,
    // escena 5 compra: producto → añadir → confirmar
    5: `
      0% { left: 80%; top: 85%; transform: scale(1); opacity: 0 }
      10% { opacity: 1 }
      25% { left: 28%; top: 62%; transform: scale(1) }
      32% { transform: scale(0.78) }
      37% { transform: scale(1) }
      62% { left: 62%; top: 72%; transform: scale(1) }
      70% { transform: scale(0.78) }
      75% { transform: scale(1) }
      100% { left: 62%; top: 72%; transform: scale(1); opacity: 1 }
    `,
    // escena 6 chat: mueve al input y "envía"
    6: `
      0% { left: 80%; top: 85%; transform: scale(1); opacity: 0 }
      10% { opacity: 1 }
      35% { left: 55%; top: 88%; transform: scale(1) }
      45% { transform: scale(0.78) }
      50% { transform: scale(1) }
      100% { left: 55%; top: 88%; transform: scale(1); opacity: 1 }
    `,
    // escena 7 CTA: al botón principal
    7: `
      0% { left: 80%; top: 85%; transform: scale(1); opacity: 0 }
      15% { opacity: 1 }
      45% { left: 50%; top: 55%; transform: scale(1) }
      55% { transform: scale(0.78) }
      62% { transform: scale(1) }
      100% { left: 50%; top: 55%; transform: scale(1); opacity: 1 }
    `,
  };

  if (!(escena in paths)) return null;
  const dur = ESCENAS[escena].fin - ESCENAS[escena].ini;

  return (
    <div key={escena} className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
      <style>{`
        @keyframes curpath { ${paths[escena]} }
      `}</style>
      <div className="ma-cursor absolute" style={{ animation: `curpath ${dur}s linear both` }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff" stroke="#000" strokeWidth="1.5" style={{ filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.8))' }}>
          <path d="M4 2 L4 20 L9 15 L12.5 22 L15 20.5 L11.5 14 L18 14 Z" />
        </svg>
        {/* ripple de click */}
        <span className="ma-ripple absolute left-1 top-1 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-emerald-300" />
      </div>
    </div>
  );
}

/* ================= COMPONENTE PRINCIPAL ================= */

const CAPTIONS = [
  'La marca que conecta continentes',
  'Crea tu cuenta en segundos',
  'El feed en tiempo real',
  'Miles de productos en cuadros',
  'Tiendas verificadas en toda América',
  'Compra fácil, pago por WhatsApp',
  'Chat directo con el vendedor',
  'Únete a IÓN MAX — gratis',
];

export default function MarketAnimation() {
  const [t, setT] = useState(0);
  const [sonidoOn, setSonidoOn] = useState(false);
  const sonido = useSonido();
  const escenaRef = useRef(-1);
  const introSonada = useRef(false);

  useEffect(() => {
    const inicio = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      setT(((now - inicio) / 1000) % DURACION);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const escena = escenaActual(t);

  useEffect(() => {
    if (escena === escenaRef.current) return;
    const prev = escenaRef.current;
    escenaRef.current = escena;
    if (!sonidoOn) return;
    if (prev === -1) { sonido.intro(); return; }
    switch (escena) {
      case 1: sonido.whoosh(); sonido.tipeo(); break;
      case 2: sonido.whoosh(); sonido.pop(); break;
      case 3: sonido.whoosh(); sonido.click(); break;
      case 4: sonido.whoosh(); sonido.click(); break;
      case 5: sonido.whoosh(); sonido.success(); break;
      case 6: sonido.whoosh(); sonido.pop(); break;
      case 7: sonido.whoosh(); sonido.fanfarra(); break;
    }
  }, [escena, sonido, sonidoOn]);

  // intro sound al activar sonido por primera vez
  useEffect(() => {
    if (sonidoOn && !introSonada.current) { introSonada.current = true; sonido.intro(); }
  }, [sonidoOn, sonido]);

  const progreso = (t / DURACION) * 100;
  const enBrowser = escena >= 1 && escena <= 6;

  const contenido = escena === 0 ? <EscenaIntro />
    : escena === 7 ? <EscenaCta />
    : enBrowser ? (
      <BrowserFrame>
        {escena === 1 && <EscenaLogin />}
        {escena === 2 && <EscenaFeed />}
        {escena === 3 && <EscenaGrid />}
        {escena === 4 && <div className="relative h-full"><EscenaTiendas /><div className="ma-push absolute inset-0"><EscenaTienda /></div></div>}
        {escena === 5 && <EscenaCompra />}
        {escena === 6 && <EscenaChat />}
      </BrowserFrame>
    ) : null;

  return (
    <div className="relative">
      <style>{`
        @keyframes ma-logo-pop { 0% { transform: scale(0.3) rotate(-10deg); opacity: 0 } 60% { transform: scale(1.15) rotate(3deg); opacity: 1 } 100% { transform: scale(1) rotate(0); opacity: 1 } }
        @keyframes ma-titulo { 0% { transform: translateY(110%); opacity: 0 } 100% { transform: translateY(0); opacity: 1 } }
        @keyframes ma-sub { 0% { opacity: 0; letter-spacing: 0.7em } 100% { opacity: 1; letter-spacing: 0.45em } }
        @keyframes ma-linea { 0% { transform: scaleX(0) } 100% { transform: scaleX(1) } }
        @keyframes ma-particula { 0%,100% { opacity: 0; transform: translateY(0) } 50% { opacity: 0.9; transform: translateY(-14px) } }
        @keyframes ma-aurora1 { 0%,100% { transform: translate(0,0) scale(1) } 50% { transform: translate(40px,30px) scale(1.15) } }
        @keyframes ma-aurora2 { 0%,100% { transform: translate(0,0) scale(1) } 50% { transform: translate(-40px,-20px) scale(1.1) } }
        @keyframes ma-scroll { 0% { transform: translateY(0) } 100% { transform: translateY(-40%) } }
        @keyframes ma-grid { 0% { transform: scale(0.88); opacity: 0 } 100% { transform: scale(1); opacity: 1 } }
        @keyframes ma-card { 0% { transform: translateY(16px); opacity: 0 } 100% { transform: translateY(0); opacity: 1 } }
        @keyframes ma-boton { 0% { transform: scale(0.7); opacity: 0 } 60% { transform: scale(1.06) } 100% { transform: scale(1); opacity: 1 } }
        @keyframes ma-modal { 0% { transform: translateY(140%) scale(0.9); opacity: 0 } 70% { transform: translateY(-4%) scale(1.02) } 100% { transform: translateY(0) scale(1); opacity: 1 } }
        @keyframes ma-check { 0% { transform: scale(0) } 60% { transform: scale(1.3) } 100% { transform: scale(1) } }
        @keyframes ma-push { 0% { transform: translateX(100%) } 100% { transform: translateX(0) } }
        @keyframes ma-burbuja { 0% { transform: translateY(14px) scale(0.9); opacity: 0 } 100% { transform: translateY(0) scale(1); opacity: 1 } }
        @keyframes ma-ripple { 0%,100% { opacity: 0; transform: translate(-50%,-50%) scale(0.4) } 50% { opacity: 0.9; transform: translate(-50%,-50%) scale(1.1) } }
        @keyframes ma-fadein { 0% { opacity: 0; transform: translateY(12px) } 100% { opacity: 1; transform: translateY(0) } }
        @keyframes ma-glow { 0%,100% { opacity: 0.45 } 50% { opacity: 1 } }
        @keyframes ma-tipecaret { 0%,100% { opacity: 1 } 50% { opacity: 0 } }
        .ma-logo-pop { animation: ma-logo-pop 1.3s cubic-bezier(.2,1.4,.4,1) both; }
        .ma-titulo { animation: ma-titulo 1s cubic-bezier(.2,1.2,.3,1) 0.5s both; }
        .ma-subtitulo { animation: ma-sub 1.1s ease 1s both; }
        .ma-linea { animation: ma-linea 1.2s ease 1.4s both, ma-glow 2.5s ease-in-out infinite; }
        .ma-particula { animation: ma-particula 2.8s ease-in-out infinite; }
        .ma-aurora1 { animation: ma-aurora1 7s ease-in-out infinite; }
        .ma-aurora2 { animation: ma-aurora2 8s ease-in-out infinite; }
        .ma-scroll { animation: ma-scroll 5s linear infinite; }
        .ma-grid { animation: ma-grid 0.7s cubic-bezier(.2,1.2,.3,1) both; }
        .ma-card { animation: ma-card 0.5s cubic-bezier(.2,1,.3,1) both; }
        .ma-campo { animation: ma-card 0.5s ease 0.4s both; }
        .ma-campo2 { animation: ma-card 0.5s ease 0.6s both; }
        .ma-boton-login { animation: ma-boton 0.6s cubic-bezier(.2,1.4,.4,1) 0.8s both; }
        .ma-tipeado { animation: ma-card 0.4s ease 0.5s both; }
        .ma-like { animation: ma-card 0.3s ease both; }
        .ma-boton-carrito { animation: ma-boton 0.6s cubic-bezier(.2,1.4,.4,1) 0.8s both; }
        .ma-boton-confirmar { animation: ma-boton 0.6s cubic-bezier(.2,1.4,.4,1) 1s both, ma-glow 1.8s ease-in-out 1.8s infinite; }
        .ma-modal { animation: ma-modal 0.7s cubic-bezier(.2,1.2,.3,1) 0.5s both; }
        .ma-check { animation: ma-check 0.6s cubic-bezier(.2,1.6,.4,1) 0.7s both; }
        .ma-push { animation: ma-push 1s cubic-bezier(.3,1,.4,1) 1.2s both; }
        .ma-burbuja1 { animation: ma-burbuja 0.6s ease 0.4s both; }
        .ma-burbuja2 { animation: ma-burbuja 0.6s ease 1.2s both; }
        .ma-burbuja3 { animation: ma-burbuja 0.6s ease 2s both; }
        .ma-burbuja4 { animation: ma-burbuja 0.6s ease 2.8s both; }
        .ma-boton-cta { animation: ma-boton 0.7s cubic-bezier(.2,1.4,.4,1) both, ma-glow 2s ease-in-out 1s infinite; }
        .ma-cursor { position: absolute; left: 0; top: 0; will-change: left, top; }
        .ma-ripple { animation: ma-ripple 1.6s ease-in-out infinite; opacity: 0; }
        .ma-caption { animation: ma-fadein 0.5s ease both; }
        .ma-escena { animation: ma-fadein 0.35s ease both; }
        .ma-vineta { background: radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.55) 100%); }
        .ma-browser { animation: ma-card 0.6s cubic-bezier(.2,1,.3,1) both; }
      `}</style>

      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#04050a] shadow-[0_40px_120px_rgba(0,0,0,0.8)]">
        {/* botón sonido */}
        <button
          type="button"
          onClick={() => {
            sonido.asegurar();
            setSonidoOn((v) => {
              const nv = !v;
              if (nv && !introSonada.current) { introSonada.current = true; sonido.intro(); }
              return nv;
            });
          }}
          className="absolute left-4 top-4 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/70 text-sm backdrop-blur transition hover:scale-110 hover:bg-black/90"
          aria-label={sonidoOn ? 'Silenciar' : 'Activar sonido'}
        >
          {sonidoOn ? '🔊' : '🔇'}
        </button>

        {/* escenario 16:9 */}
        <div className="relative aspect-video w-full">
          <GranoFondo />
          <div key={escena} className="ma-escena absolute inset-0">
            <div className="flex h-full items-center justify-center p-3 sm:p-5">
              {escena === 0 || escena === 7 ? (
                <div className="h-full w-full">{contenido}</div>
              ) : (
                <div className="h-full w-full max-w-5xl">{contenido}</div>
              )}
            </div>
          </div>
          <CursorFalso escena={escena} />
          <div className="ma-vineta pointer-events-none absolute inset-0" />
        </div>

        {/* caption */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-6 pb-4 pt-10 text-center">
          <p key={`cap-${escena}`} className="ma-caption text-sm font-semibold tracking-wide text-slate-100 sm:text-base">
            {CAPTIONS[escena]}
          </p>
        </div>

        {/* progreso + escenas */}
        <div className="absolute left-0 right-0 top-0 z-30 h-1 bg-white/10">
          <div className="h-full bg-gradient-to-r from-emerald-400 to-teal-300 transition-[width] duration-100" style={{ width: `${progreso}%` }} />
        </div>
        <div className="absolute right-4 top-4 z-30 flex gap-1.5">
          {ESCENAS.map((_, i) => (
            <span key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === escena ? 'w-5 bg-emerald-400' : 'w-1.5 bg-white/25'}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
