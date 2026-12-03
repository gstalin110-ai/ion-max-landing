'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';

/* ============================================================
   MARKET ANIMATION — promo cinematográfica estilo Apple (~24s)
   Imitación fiel de la app real: splash → login → feed → grid
   → tiendas → tienda → compra → CTA. Sonido sintetizado con
   Web Audio API (cero archivos de audio).
   ============================================================ */

const DURACION = 24;
const ESCENAS = [
  { ini: 0,   fin: 3   },  // 0. Logo splash
  { ini: 3,   fin: 6.5 },  // 1. Login / crear cuenta
  { ini: 6.5, fin: 10.5 }, // 2. Feed lista
  { ini: 10.5,fin: 14  },  // 3. Feed cuadros
  { ini: 14,  fin: 17  },  // 4. Tiendas → tienda
  { ini: 17,  fin: 20.5 }, // 5. Compra
  { ini: 20.5,fin: 24  },  // 6. CTA
];

function escenaActual(t: number): number {
  const idx = ESCENAS.findIndex((e) => t >= e.ini && t < e.fin);
  return idx === -1 ? ESCENAS.length - 1 : idx;
}

/* ---------------- SONIDO (Web Audio sintetizado) ---------------- */

function useSonido() {
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const [activo, setActivo] = useState(false);

  const asegurar = useCallback(() => {
    if (!ctxRef.current) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ctxRef.current = new AC();
      masterRef.current = ctxRef.current.createGain();
      masterRef.current.gain.value = 0.5;
      masterRef.current.connect(ctxRef.current.destination);
    }
    if (ctxRef.current.state === 'suspended') void ctxRef.current.resume();
  }, []);

  const whoosh = useCallback(() => {
    asegurar();
    const ctx = ctxRef.current!, master = masterRef.current!;
    const dur = 0.45;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filtro = ctx.createBiquadFilter();
    filtro.type = 'bandpass';
    filtro.Q.value = 1.2;
    filtro.frequency.setValueAtTime(300, ctx.currentTime);
    filtro.frequency.exponentialRampToValueAtTime(3200, ctx.currentTime + dur);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    src.connect(filtro); filtro.connect(gain); gain.connect(master);
    src.start();
  }, [asegurar]);

  const tap = useCallback(() => {
    asegurar();
    const ctx = ctxRef.current!, master = masterRef.current!;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(720, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(980, ctx.currentTime + 0.06);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.09);
    osc.connect(gain); gain.connect(master);
    osc.start(); osc.stop(ctx.currentTime + 0.1);
  }, [asegurar]);

  const chime = useCallback(() => {
    asegurar();
    const ctx = ctxRef.current!, master = masterRef.current!;
    [523.25, 659.25, 783.99].forEach((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = f;
      const gain = ctx.createGain();
      const t0 = ctx.currentTime + i * 0.09;
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(0.22, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.6);
      osc.connect(gain); gain.connect(master);
      osc.start(t0); osc.stop(t0 + 0.65);
    });
  }, [asegurar]);

  const toggle = useCallback(() => {
    asegurar();
    setActivo((v) => !v);
  }, [asegurar]);

  // sonido activo/inactivo controlado por estado externo
  const setHabilitado = useCallback((v: boolean) => {
    if (masterRef.current && ctxRef.current) masterRef.current.gain.value = v ? 0.5 : 0;
    setActivo(v);
  }, []);

  return { whoosh, tap, chime, toggle, activo, setHabilitado, asegurar };
}

/* ---------------- MOCKUPS — fieles a la app real ---------------- */

function MarcoApp({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-[330px] overflow-hidden rounded-[2.2rem] border border-white/15 bg-[#0a0a0e] shadow-[0_30px_90px_rgba(0,0,0,0.7)]">
      <div className="flex items-center justify-between px-5 pt-3">
        <span className="h-1.5 w-12 rounded-full bg-white/20" />
        <span className="flex items-center gap-1.5">
          <span className="h-1 w-1 rounded-full bg-emerald-400" />
          <span className="text-[8px] font-bold tracking-[0.25em] text-slate-500">IÓN MAX</span>
        </span>
        <span className="h-1.5 w-12 rounded-full bg-white/20" />
      </div>
      <div className="relative h-[390px] overflow-hidden">{children}</div>
      {/* bottom nav real de la app */}
      <div className="flex items-center justify-around border-t border-white/10 bg-[#0d0d12] px-2 py-2">
        {['Inicio', 'Catálogo', 'Tiendas', 'Mensajes', 'Perfil'].map((tab, i) => (
          <div key={tab} className="flex flex-col items-center gap-0.5">
            <span className={`h-1 w-6 rounded-full ${i === 0 ? 'bg-emerald-400' : 'bg-transparent'}`} />
            <span className={`text-[7px] font-semibold ${i === 0 ? 'text-emerald-300' : 'text-slate-500'}`}>{tab}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const CARD = 'overflow-hidden rounded-3xl border border-white/10 bg-[#121416]/90 shadow-lg';

function TarjetaReal({ oferta = false, grad = 'from-violet-600/40 to-fuchsia-600/30', precio = '$45.00' }: { oferta?: boolean; grad?: string; precio?: string }) {
  return (
    <article className={`${CARD} flex gap-3 p-3`}>
      <div className={`relative h-[104px] w-[104px] shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br ${grad}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_60%)]" />
        {oferta && <span className="absolute left-1.5 top-1.5 rounded-full bg-rose-500 px-2 py-0.5 text-[8px] font-extrabold text-white">OFERTA</span>}
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <p className="truncate text-[12px] font-bold text-white">Producto destacado</p>
        <p className="truncate text-[9px] text-slate-500">Vendedor verificado</p>
        <div className="mt-auto flex items-end justify-between">
          <span className="nums-tabular text-lg font-extrabold text-[#cfd5dc]">{precio}</span>
          <div className="flex gap-1">
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[9px]">♡</span>
            <span className="flex h-6 items-center justify-center rounded-full bg-emerald-400 px-2.5 text-[8px] font-extrabold uppercase text-emerald-950">Pedir</span>
          </div>
        </div>
      </div>
    </article>
  );
}

/* --- Escena 0: Splash logo --- */
function EscenaLogo() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-5 bg-[#050507] px-8 text-center">
      <div className="ma-logo-pop relative">
        <div className="absolute -inset-10 animate-pulse rounded-full bg-emerald-400/15 blur-3xl" />
        <Image src="/logo.png" alt="IÓN MAX" width={110} height={110} className="relative h-24 w-24 object-contain drop-shadow-[0_0_50px_rgba(52,211,153,0.5)]" priority />
      </div>
      <p className="ma-titulo titulo-display bg-gradient-to-r from-white via-emerald-200 to-white bg-clip-text text-4xl font-extrabold tracking-[0.25em] text-transparent">
        IÓN MAX
      </p>
      <p className="ma-subtitle text-[10px] font-bold uppercase tracking-[0.4em] text-slate-500">Tu mercado, tu mundo</p>
    </div>
  );
}

/* --- Escena 1: Login real (PantallasAcceso) --- */
function EscenaLogin() {
  return (
    <div className="flex h-full flex-col items-center justify-center bg-[#0a0a0e] px-5">
      <div className="ma-card w-full max-w-[290px] rounded-2xl border border-white/10 bg-[#121416] p-5 shadow-2xl">
        <div className="flex flex-col items-center gap-2 text-center">
          <Image src="/logo.png" alt="" width={44} height={44} className="h-11 w-11 object-contain" />
          <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-emerald-300">Acceso seguro</p>
          <h3 className="text-lg font-extrabold text-white">Crear cuenta gratis</h3>
          <div className="flex flex-wrap justify-center gap-x-2 gap-y-1 text-[8px] font-semibold text-slate-400">
            <span>✓ Tiendas verificadas</span><span>✓ Envíos</span><span>✓ Soporte</span>
          </div>
        </div>
        <div className="mt-4 space-y-2">
          <div className="ma-campo rounded-xl border border-white/10 bg-black px-3.5 py-2.5 text-[10px] text-slate-500">correo@ejemplo.com</div>
          <div className="ma-campo2 rounded-xl border border-white/10 bg-black px-3.5 py-2.5 text-[10px] text-slate-500">••••••••</div>
          <div className="ma-boton-login mt-1 rounded-xl bg-emerald-400 py-2.5 text-center text-[10px] font-extrabold uppercase tracking-wide text-emerald-950">
            Continuar
          </div>
          <p className="pt-1 text-center text-[8px] text-slate-500">¿Ya tienes cuenta? <span className="text-emerald-300">Iniciar sesión</span></p>
        </div>
      </div>
    </div>
  );
}

/* --- Escena 2/3: Feed real (TarjetaProductoFeed) --- */
function EscenaFeed({ modo }: { modo: 'lista' | 'cuadros' }) {
  const items = [
    { grad: 'from-violet-600/50 to-fuchsia-600/40', precio: '$45.00', oferta: true },
    { grad: 'from-sky-600/50 to-blue-600/40', precio: '$32.00' },
    { grad: 'from-emerald-600/50 to-teal-600/40', precio: '$28.50', oferta: true },
    { grad: 'from-amber-600/50 to-orange-600/40', precio: '$19.99' },
    { grad: 'from-rose-600/50 to-pink-600/40', precio: '$54.00' },
    { grad: 'from-cyan-600/50 to-sky-600/40', precio: '$41.25' },
  ];
  return (
    <div className="flex h-full flex-col bg-[#0a0a0e]">
      {/* header estilo app */}
      <div className="flex items-center gap-2 px-4 pt-2">
        <div className="flex h-7 flex-1 items-center rounded-full border border-white/10 bg-white/5 px-3 text-[9px] text-slate-500">🔍 Buscar productos…</div>
        <div className={`rounded-full px-2 py-1 text-[7px] font-bold ${modo === 'lista' ? 'bg-emerald-400/20 text-emerald-300' : 'bg-white/5 text-slate-500'}`}>☰</div>
        <div className={`rounded-full px-2 py-1 text-[7px] font-bold ${modo === 'cuadros' ? 'bg-emerald-400/20 text-emerald-300' : 'bg-white/5 text-slate-500'}`}>⊞</div>
      </div>
      {modo === 'lista' ? (
        <div className="ma-scroll flex flex-1 flex-col gap-2.5 overflow-hidden p-3 pt-2">
          {items.map((it, i) => <TarjetaReal key={i} {...it} />)}
        </div>
      ) : (
        <div className="ma-grid flex-1 overflow-hidden p-3 pt-2">
          <div className="grid grid-cols-2 gap-2.5">
            {items.map((it, i) => (
              <div key={i} className={`${CARD} overflow-hidden`}>
                <div className={`relative h-[86px] bg-gradient-to-br ${it.grad}`}>
                  {it.oferta && <span className="absolute left-1 top-1 rounded-full bg-rose-500 px-1.5 py-0.5 text-[7px] font-extrabold text-white">OFERTA</span>}
                </div>
                <div className="space-y-1 p-2">
                  <div className="h-1.5 w-3/4 rounded bg-white/15" />
                  <div className="flex items-center justify-between">
                    <span className="nums-tabular text-[11px] font-extrabold text-[#cfd5dc]">{it.precio}</span>
                    <span className="text-[7px] text-slate-500">★ 4.9</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* --- Escena 4: Tiendas → tienda --- */
function EscenaTiendas() {
  return (
    <div className="flex h-full flex-col bg-[#0a0a0e]">
      <div className="px-4 pt-3">
        <p className="text-[12px] font-extrabold text-white">Tiendas verificadas</p>
        <p className="text-[8px] text-slate-500">Vende y compra con confianza</p>
      </div>
      <div className="ma-scroll mt-2 flex flex-1 flex-col gap-2 overflow-hidden px-3">
        {[
          { g: 'from-indigo-600/60 to-purple-600/40', n: 'Moda Urbana EC', v: true },
          { g: 'from-emerald-600/60 to-teal-600/40', n: 'Tecno Shop MX', v: true },
          { g: 'from-amber-600/60 to-orange-600/40', n: 'Belleza Total', v: true },
          { g: 'from-rose-600/60 to-pink-600/40', n: 'Deportes Pro', v: true },
          { g: 'from-cyan-600/60 to-sky-600/40', n: 'Hogar & Deco', v: true },
        ].map((s, i) => (
          <div key={i} className={`${CARD} flex items-center gap-3 p-2.5`}>
            <div className={`h-11 w-11 shrink-0 rounded-xl bg-gradient-to-br ${s.g}`} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-bold text-white">{s.n}</p>
              <p className="text-[8px] text-slate-500">{s.v ? '✓ Verificada · ' : ''}128 productos</p>
            </div>
            <span className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-2.5 py-1 text-[8px] font-bold text-emerald-300">Visitar</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function EscenaTienda() {
  return (
    <div className="flex h-full flex-col bg-[#0a0a0e]">
      <div className="relative h-[92px] bg-gradient-to-r from-indigo-700/70 via-purple-700/50 to-pink-700/50">
        <div className="absolute -bottom-4 left-3 flex items-end gap-2.5">
          <div className="h-14 w-14 rounded-2xl border-[3px] border-[#0a0a0e] bg-gradient-to-br from-gold-400 to-amber-600" />
          <div className="mb-1">
            <p className="text-[12px] font-extrabold text-white">Moda Urbana EC</p>
            <p className="text-[8px] text-emerald-300">✓ Tienda verificada</p>
          </div>
        </div>
        <div className="absolute right-3 top-2 rounded-full bg-emerald-400 px-3 py-1.5 text-[8px] font-extrabold uppercase text-emerald-950">Seguir</div>
      </div>
      <div className="mt-7 flex-1 space-y-2 px-3">
        <p className="text-[10px] font-bold text-slate-400">Productos de la tienda</p>
        <TarjetaReal grad="from-fuchsia-600/50 to-purple-600/40" precio="$45.00" oferta />
        <TarjetaReal grad="from-sky-600/50 to-indigo-600/40" precio="$32.00" />
      </div>
    </div>
  );
}

/* --- Escena 5: Compra --- */
function EscenaCompra() {
  return (
    <div className="relative flex h-full flex-col bg-[#0a0a0e]">
      <div className="flex-1 space-y-2 p-3 pt-4">
        <div className={`${CARD} flex items-center gap-3 p-3`}>
          <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-fuchsia-600/60 to-purple-600/40" />
          <div className="flex-1">
            <p className="text-[11px] font-bold text-white">Producto destacado</p>
            <p className="text-[8px] text-slate-500">Talla M · Envío gratis</p>
          </div>
          <span className="nums-tabular text-[12px] font-extrabold text-[#cfd5dc]">$45.00</span>
        </div>
        <div className={`${CARD} space-y-1.5 p-3`}>
          <div className="flex justify-between text-[9px]"><span className="text-slate-400">Subtotal</span><span className="text-white">$45.00</span></div>
          <div className="flex justify-between text-[9px]"><span className="text-slate-400">Envío</span><span className="text-emerald-300">Gratis</span></div>
          <div className="flex justify-between border-t border-white/10 pt-1.5 text-[10px] font-extrabold"><span className="text-white">Total</span><span className="nums-tabular text-[#cfd5dc]">$45.00</span></div>
        </div>
        <div className="ma-boton-compra rounded-xl bg-emerald-400 py-2.5 text-center text-[10px] font-extrabold uppercase tracking-wide text-emerald-950">
          Confirmar pedido
        </div>
      </div>
      {/* modal éxito */}
      <div className="ma-modal absolute inset-x-5 bottom-5 rounded-2xl border border-emerald-400/30 bg-[#101016] p-4 text-center shadow-2xl">
        <div className="ma-check mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500/20">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
        </div>
        <p className="text-[12px] font-extrabold text-white">¡Pedido enviado!</p>
        <p className="mt-0.5 text-[8px] leading-relaxed text-slate-400">El vendedor fue notificado.<br/>Coordina el pago por WhatsApp.</p>
      </div>
    </div>
  );
}

/* --- Escena 6: CTA --- */
function EscenaCta() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 bg-[#050507] px-8 text-center">
      <Image src="/logo.png" alt="IÓN MAX" width={64} height={64} className="h-14 w-14 object-contain drop-shadow-[0_0_35px_rgba(52,211,153,0.45)]" />
      <p className="text-base font-extrabold text-white">Crea tu cuenta gratis</p>
      <div className="flex w-full max-w-[230px] flex-col gap-2">
        <div className="ma-boton-cta rounded-xl bg-emerald-400 py-2.5 text-center text-[10px] font-extrabold uppercase tracking-wide text-emerald-950">Crear cuenta</div>
        <div className="rounded-xl border border-white/15 bg-white/5 py-2.5 text-center text-[10px] font-bold text-slate-200">Descargar la app</div>
      </div>
      <p className="text-[8px] uppercase tracking-[0.35em] text-slate-600">Disponible en toda América</p>
    </div>
  );
}

const ESCENAS_UI = [
  <EscenaLogo key="0" />,
  <EscenaLogin key="1" />,
  <EscenaFeed key="2" modo="lista" />,
  <EscenaFeed key="3" modo="cuadros" />,
  <div key="4" className="flex h-full flex-col">
    {/* transición tiendas→tienda dentro de la escena */}
    <div className="ma-subtiendas flex-1"><EscenaTiendas /></div>
  </div>,
  <EscenaCompra key="5" />,
  <EscenaCta key="6" />,
];

/* tienda entra como "push" sobre tiendas — overlay dentro del marco */
function EscenaTiendasTienda() {
  return (
    <div className="relative h-full">
      <EscenaTiendas />
      <div className="ma-push absolute inset-0"><EscenaTienda /></div>
    </div>
  );
}

const CAPTIONS = [
  'La marca que conecta continentes',
  'Crea tu cuenta en segundos',
  'Explora el feed en tiempo real',
  'Miles de productos en cuadros',
  'Tiendas verificadas en toda América',
  'Pide en segundos, sin llamadas',
  'Únete a IÓN MAX — gratis',
];

export default function MarketAnimation() {
  const [t, setT] = useState(0);
  const sonido = useSonido();
  const escenaRef = useRef(-1);
  const [sonidoOn, setSonidoOn] = useState(false);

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

  // SFX por cambio de escena
  useEffect(() => {
    if (escena === escenaRef.current) return;
    escenaRef.current = escena;
    if (!sonidoOn) return;
    if (escena === 5) sonido.chime();
    else sonido.whoosh();
    if (escena === 1 || escena === 4) sonido.tap();
  }, [escena, sonido, sonidoOn]);

  const progreso = (t / DURACION) * 100;
  const enMarco = escena >= 1 && escena <= 5;

  return (
    <div className="relative">
      <style>{`
        @keyframes ma-pop { 0% { transform: scale(0.3) rotate(-10deg); opacity: 0 } 60% { transform: scale(1.15) rotate(3deg); opacity: 1 } 100% { transform: scale(1) rotate(0); opacity: 1 } }
        @keyframes ma-titulo { 0% { transform: translateY(110%); opacity: 0 } 100% { transform: translateY(0); opacity: 1 } }
        @keyframes ma-sub { 0% { opacity: 0; letter-spacing: 0.7em } 100% { opacity: 1; letter-spacing: 0.4em } }
        @keyframes ma-scroll { 0% { transform: translateY(0) } 100% { transform: translateY(-42%) } }
        @keyframes ma-grid { 0% { transform: scale(0.9); opacity: 0 } 100% { transform: scale(1); opacity: 1 } }
        @keyframes ma-card { 0% { transform: translateY(18px); opacity: 0 } 100% { transform: translateY(0); opacity: 1 } }
        @keyframes ma-modal { 0% { transform: translateY(130%); opacity: 0 } 70% { transform: translateY(-5%) } 100% { transform: translateY(0); opacity: 1 } }
        @keyframes ma-check { 0% { transform: scale(0) } 60% { transform: scale(1.25) } 100% { transform: scale(1) } }
        @keyframes ma-push { 0% { transform: translateX(100%) } 100% { transform: translateX(0) } }
        @keyframes ma-subtiendas { 0%,100% { opacity: 1 } }
        @keyframes ma-boton { 0% { transform: scale(0.7); opacity: 0 } 60% { transform: scale(1.06) } 100% { transform: scale(1); opacity: 1 } }
        @keyframes ma-fadein { 0% { opacity: 0; transform: translateY(12px) } 100% { opacity: 1; transform: translateY(0) } }
        @keyframes ma-glow { 0%,100% { opacity: 0.45 } 50% { opacity: 1 } }
        @keyframes ma-grain { 0% { transform: translate(0,0) } 100% { transform: translate(-40px,30px) } }
        .ma-logo-pop { animation: ma-pop 1.3s cubic-bezier(.2,1.4,.4,1) both; }
        .ma-titulo > p, .ma-titulo { animation: ma-titulo 0.9s cubic-bezier(.2,1.2,.3,1) 0.4s both; }
        .ma-subtitle { animation: ma-sub 1s ease 0.9s both; }
        .ma-scroll { animation: ma-scroll 4.5s linear infinite; }
        .ma-grid { animation: ma-grid 0.7s cubic-bezier(.2,1.2,.3,1) both; }
        .ma-card { animation: ma-card 0.5s cubic-bezier(.2,1,.3,1) both; }
        .ma-campo { animation: ma-card 0.5s ease 0.5s both; }
        .ma-campo2 { animation: ma-card 0.5s ease 0.7s both; }
        .ma-boton-login { animation: ma-boton 0.6s cubic-bezier(.2,1.4,.4,1) 0.9s both; }
        .ma-modal { animation: ma-modal 0.7s cubic-bezier(.2,1.2,.3,1) 0.4s both; }
        .ma-check { animation: ma-check 0.6s cubic-bezier(.2,1.6,.4,1) 0.6s both; }
        .ma-push { animation: ma-push 0.9s cubic-bezier(.3,1,.4,1) 1.1s both; }
        .ma-boton-compra { animation: ma-boton 0.6s cubic-bezier(.2,1.4,.4,1) 0.6s both, ma-glow 1.8s ease-in-out 1.4s infinite; }
        .ma-boton-cta { animation: ma-boton 0.7s cubic-bezier(.2,1.4,.4,1) both, ma-glow 2s ease-in-out 1s infinite; }
        .ma-caption { animation: ma-fadein 0.5s ease both; }
        .ma-vineta { background: radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.5) 100%); }
        .ma-escena { animation: ma-fadein 0.35s ease both; }
      `}</style>

      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#050507] shadow-[0_40px_120px_rgba(0,0,0,0.75)]">
        {/* botón de sonido */}
        <button
          type="button"
          onClick={() => { sonido.asegurar(); sonido.whoosh(); setSonidoOn((v) => { sonido.setHabilitado(!v); return !v; }); }}
          className="absolute left-4 top-4 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/60 text-sm backdrop-blur transition hover:bg-black/80"
          aria-label={sonidoOn ? 'Silenciar' : 'Activar sonido'}
        >
          {sonidoOn ? '🔊' : '🔇'}
        </button>

        {/* contenido de escena */}
        <div key={escena} className="ma-escena relative">
          {enMarco ? (
            <div className="flex justify-center p-4 sm:p-6">
              {escena === 4 ? <div className="w-full max-w-[330px]"><EscenaTiendasTienda /></div> : <MarcoApp>{ESCENAS_UI[escena]}</MarcoApp>}
            </div>
          ) : (
            <div className="flex justify-center">{ESCENAS_UI[escena]}</div>
          )}
        </div>

        {/* viñeta cinematográfica */}
        <div className="ma-vineta pointer-events-none absolute inset-0" />

        {/* caption inferior */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-6 pb-5 pt-12 text-center">
          <p key={`cap-${escena}`} className="ma-caption text-sm font-semibold tracking-wide text-slate-100 sm:text-base">
            {CAPTIONS[escena]}
          </p>
        </div>

        {/* barra de progreso tipo video */}
        <div className="absolute left-0 right-0 top-0 z-10 h-1 bg-white/10">
          <div className="h-full bg-gradient-to-r from-emerald-400 to-teal-300 transition-[width] duration-100" style={{ width: `${progreso}%` }} />
        </div>

        {/* indicador de escenas */}
        <div className="absolute right-4 top-4 z-10 flex gap-1.5">
          {ESCENAS.map((_, i) => (
            <span key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === escena ? 'w-5 bg-emerald-400' : 'w-1.5 bg-white/25'}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
