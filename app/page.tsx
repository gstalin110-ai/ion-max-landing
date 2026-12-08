import Image from 'next/image';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import {
  ArrowRight, ArrowUpRight, Globe, BadgeCheck, Phone, Store, ShoppingBag,
  CalendarDays, MessageCircle, Wallet, Gift, Sparkles, CreditCard, Package,
  Zap, ShieldCheck, Users, Search, Heart, MapPin, TrendingUp, Star,
  Headphones, Watch, Footprints, Backpack, SprayCan, Glasses,
} from 'lucide-react';
import AnioActual from './AnioActual';
import PopupEncuesta from './components/PopupEncuesta';
import BotonInstalarPwa from './components/BotonInstalarPwa';

const APP_URL = 'https://app.ionmaxultimate.com';
const WHATSAPP_URL = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_ADMIN ?? '593980887170'}`;

const CATEGORIAS_MARQUEE = [
  'Moda', 'Tecnología', 'Hogar', 'Belleza', 'Comida', 'Servicios',
  'Salud', 'Deportes', 'Juguetes', 'Mascotas', 'Automotriz', 'Educación',
];

const FEATURES_BENTO = [
  {
    icono: Store, grande: true,
    titulo: 'Tu tienda online en minutos',
    texto: 'Catálogo con fotos, precios y descripción profesional. Tu link único para compartir por WhatsApp o redes sociales. Sin comisiones por publicar.',
    extra: '63 categorías de negocio con herramientas a la medida',
  },
  {
    icono: CalendarDays,
    titulo: 'Reservas sin llamadas',
    texto: 'Restaurantes, spas y consultorios confirman con fecha, hora y personas reales.',
  },
  {
    icono: MessageCircle,
    titulo: 'Chat directo',
    texto: 'Negociación y coordinación de entrega en un chat privado integrado.',
  },
  {
    icono: CreditCard, grande: true,
    titulo: 'Pagos con respaldo global',
    texto: 'PayPal donde esté disponible y pago contra entrega con comprobantes organizados. Cada pedido llega con ID único y estados claros.',
    extra: 'Comprobantes listos para descargar en PNG',
  },
  {
    icono: Sparkles,
    titulo: 'Modo Profesional',
    texto: 'Medidas a medida, cotizaciones de eventos, agenda de citas y más según tu rubro.',
  },
  {
    icono: Gift,
    titulo: 'Referidos que pagan',
    texto: '5 días Pro por cada persona que se registre con tu link. Sin límite — se acumulan.',
  },
];

const PASOS = [
  { numero: '01', titulo: 'Crea tu cuenta', texto: 'Registro gratis con Google o correo. Verificación de edad incluida.' },
  { numero: '02', titulo: 'Publica o explora', texto: 'Vendedores: sube tus productos y activa tu tienda. Compradores: explora y reserva.' },
  { numero: '03', titulo: 'Vende y crece', texto: 'Recibe pedidos en tu panel, compártelos por WhatsApp y gana con referidos.' },
];

const ICONOS_SOCIALES = {
  instagram: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
  ),
  tiktok: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
  ),
  facebook: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
  ),
};

const ENLACES_SOCIALES = [
  { clave: 'instagram' as const, href: 'https://www.instagram.com/ionmaxultimate', label: 'Instagram IÓN MAX' },
  { clave: 'tiktok' as const, href: 'https://www.tiktok.com/@ionmaxultimate', label: 'TikTok IÓN MAX' },
  { clave: 'facebook' as const, href: 'https://www.facebook.com/ionmaxultimate', label: 'Facebook IÓN MAX' },
];

/* Mockup CSS de la app — vitrina decorativa del marketplace */
function MockupApp() {
  const productos = [
    { nombre: 'Auriculares Pro', precio: '$49.99', tag: 'OFERTA', grad: 'from-blue-500/40 to-indigo-600/30', icono: Headphones },
    { nombre: 'Reloj Smart X', precio: '$89.00', tag: 'NUEVO', grad: 'from-gold-400/30 to-amber-600/20', icono: Watch },
    { nombre: 'Zapatillas Air', precio: '$64.50', tag: null, grad: 'from-emerald-500/30 to-teal-600/20', icono: Footprints },
    { nombre: 'Mochila Urban', precio: '$39.99', tag: 'ENVÍO GRATIS', grad: 'from-violet-500/30 to-purple-600/20', icono: Backpack },
    { nombre: 'Perfume Noir', precio: '$29.99', tag: null, grad: 'from-rose-500/30 to-pink-600/20', icono: SprayCan },
    { nombre: 'Gafas Sol', precio: '$24.99', tag: 'TOP', grad: 'from-cyan-500/30 to-sky-600/20', icono: Glasses },
  ];
  return (
    <div className="mockup-perspectiva relative mx-auto max-w-5xl">
      <div className="mockup-3d relative overflow-hidden rounded-2xl border border-white/15 bg-[#0b0d10]/95 shadow-[0_40px_120px_rgba(0,0,0,0.8)] backdrop-blur-xl">
        {/* Barra del navegador */}
        <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-rose-500/70" />
            <span className="h-3 w-3 rounded-full bg-amber-400/70" />
            <span className="h-3 w-3 rounded-full bg-emerald-500/70" />
          </div>
          <div className="mx-auto flex w-full max-w-xs items-center gap-2 rounded-lg border border-white/10 bg-black/50 px-3 py-1.5 text-[11px] text-slate-500">
            <Globe size={11} /> app.ionmaxultimate.com/marketplace
          </div>
          <div className="w-14" />
        </div>
        {/* Contenido app */}
        <div className="grid grid-cols-[180px_1fr]">
          {/* Sidebar mini */}
          <div className="hidden border-r border-white/10 bg-white/[0.02] p-4 sm:block">
            <div className="mb-4 flex items-center gap-2">
              <Image src="/logo.png" alt="" width={24} height={24} className="h-6 w-6 rounded-md object-contain" />
              <span className="text-[11px] font-extrabold tracking-widest text-white">IÓN MAX</span>
            </div>
            {['Red General', 'Tiendas', 'Ranking'].map((item, i) => (
              <div key={item} className={`mb-1.5 rounded-lg px-3 py-2 text-[11px] font-semibold ${i === 0 ? 'bg-gold-500/15 text-gold-200' : 'text-slate-500'}`}>{item}</div>
            ))}
            <div className="mt-6 space-y-2">
              {[80, 60, 90].map((w, i) => (
                <div key={i} className="h-2 rounded-full bg-white/10" style={{ width: `${w}%` }} />
              ))}
            </div>
          </div>
          {/* Feed */}
          <div className="p-4 sm:p-5">
            <div className="mb-4 flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-3 py-2.5">
              <Search size={14} className="text-slate-500" />
              <span className="text-[11px] text-slate-500">Buscar productos, tiendas…</span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {productos.map((p) => (
                <div key={p.nombre} className="group overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition hover:border-gold-400/40">
                  <div className={`relative flex h-20 items-center justify-center bg-gradient-to-br sm:h-24 ${p.grad}`}>
                    <p.icono size={30} className="text-white/70 drop-shadow-lg transition group-hover:scale-110 group-hover:text-white" />
                    {p.tag && <span className="absolute left-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-wider text-gold-200 backdrop-blur">{p.tag}</span>}
                    <Heart size={12} className="absolute right-2 top-2 text-white/50" />
                  </div>
                  <div className="p-2.5">
                    <p className="truncate text-[11px] font-bold text-white">{p.nombre}</p>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="text-[11px] font-extrabold text-gold-200">{p.precio}</span>
                      <span className="flex items-center gap-0.5 text-[9px] text-slate-500"><Star size={8} className="fill-gold-400 text-gold-400" />4.9</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
              <div className="flex items-center gap-2 text-[10px] text-slate-400"><TrendingUp size={12} className="text-emerald-400" /> +2.4k productos esta semana</div>
              <div className="flex items-center gap-1.5 text-[10px] text-slate-500"><MapPin size={11} /> América</div>
            </div>
          </div>
        </div>
      </div>
      {/* Glow debajo del mockup */}
      <div className="pointer-events-none absolute -bottom-10 left-1/2 h-24 w-[80%] -translate-x-1/2 rounded-full bg-blue-500/20 blur-3xl" />
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#050507] text-slate-200">
      {/* ===== Fondo vivo: auroras animadas + grid ===== */}
      <div className="pointer-events-none fixed inset-0" aria-hidden="true">
        <div className="aurora-blob left-[-15%] top-[-10%] h-[55vw] w-[55vw] bg-blue-600/25" />
        <div className="aurora-blob right-[-12%] top-[15%] h-[45vw] w-[45vw] bg-gold-500/10" style={{ animationDelay: '-6s' }} />
        <div className="aurora-blob bottom-[-20%] left-[20%] h-[50vw] w-[50vw] bg-indigo-600/15" style={{ animationDelay: '-12s' }} />
        <div
          className="absolute inset-0 opacity-[0.3]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse 100% 70% at 50% 0%, black 25%, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(ellipse 100% 70% at 50% 0%, black 25%, transparent 80%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050507]" />
      </div>

      <PopupEncuesta />

      {/* ===== Navbar ===== */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] bg-black/50 backdrop-blur-2xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo.png" alt="IÓN MAX" width={38} height={38} className="h-9 w-9 rounded-xl object-contain" />
            <span className="titulo-display text-lg font-extrabold tracking-[0.16em] text-white">IÓN MAX</span>
          </Link>
          <div className="hidden items-center gap-7 text-[13px] font-semibold text-slate-400 md:flex">
            <a href="#compradores" className="transition hover:text-white">Compradores</a>
            <a href="#vendedores" className="transition hover:text-white">Vendedores</a>
            <a href="#como-funciona" className="transition hover:text-white">Cómo funciona</a>
            <Link href="/guia" className="transition hover:text-white">Guía vendedor</Link>
            <a href="/encuesta" className="transition hover:text-white">Comunidad</a>
          </div>
          <div className="flex items-center gap-2">
            <BotonInstalarPwa variant="navbar" />
            <Link
              href={APP_URL}
              className="brillo-borde inline-flex items-center gap-2 rounded-lg bg-gold-500 px-4 py-2 text-sm font-bold text-[#111318] transition hover:bg-gold-400"
            >
              Entrar a la App
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </nav>

      {/* ===== Hero ===== */}
      <section className="relative px-4 pb-16 pt-36 sm:px-6 sm:pt-44">
        <div className="mx-auto max-w-5xl text-center">
          <div className="hero-entrada mb-8 inline-flex items-center gap-2 rounded-full border border-gold-400/25 bg-gold-500/[0.07] px-4 py-1.5 backdrop-blur" style={{ '--hero-delay': '0ms' } as CSSProperties}>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-xs font-semibold tracking-wide text-gold-200">Marketplace en vivo</span>
          </div>
          <h1 className="hero-entrada titulo-display mb-7 text-[2.75rem] leading-[1.02] sm:text-7xl lg:text-[5.2rem]" style={{ '--hero-delay': '120ms' } as CSSProperties}>
            <span className="texto-degradado-hero">Todo tu comercio,</span>
            <br />
            <span className="texto-brillo-dorado">en una sola app</span>
          </h1>
          <p className="hero-entrada mx-auto mb-10 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg" style={{ '--hero-delay': '240ms' } as CSSProperties}>
            IÓN MAX es la app de compras y ventas: un marketplace donde encuentras productos y servicios de negocios reales, hablas directo con el vendedor por chat y compras con reserva o entrega a domicilio — todo gratis, desde cualquier navegador.
          </p>
          <div className="hero-entrada flex flex-col items-center justify-center gap-3 sm:flex-row" style={{ '--hero-delay': '360ms' } as CSSProperties}>
            <Link
              href={APP_URL}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold-500 px-8 py-4 text-sm font-bold text-[#111318] shadow-[0_0_45px_rgba(196,203,211,0.25)] transition hover:bg-gold-400 hover:shadow-[0_0_60px_rgba(196,203,211,0.4)] sm:w-auto"
            >
              <Globe size={18} />
              Explorar la App
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <BotonInstalarPwa variant="hero" />
          </div>
          <div className="hero-entrada mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row" style={{ '--hero-delay': '420ms' } as CSSProperties}>
            <Link
              href={`${APP_URL}/registro`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-8 py-4 text-sm font-semibold text-slate-200 backdrop-blur transition hover:border-gold-400/40 hover:bg-white/[0.08] hover:text-white sm:w-auto"
            >
              <Store size={18} />
              Abrir mi tienda gratis
            </Link>
          </div>
          {/* Mini stats */}
          <div className="hero-entrada mx-auto mt-12 grid max-w-2xl grid-cols-3 gap-3" style={{ '--hero-delay': '480ms' } as CSSProperties}>
            {[
              { valor: '100%', label: 'Gratis para empezar' },
              { valor: '63', label: 'Categorías de negocio' },
              { valor: '24/7', label: 'Tu tienda siempre abierta' },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-4 backdrop-blur">
                <p className="texto-brillo-dorado text-xl font-extrabold sm:text-2xl">{s.valor}</p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mockup de la app */}
        <div className="hero-entrada mt-16 sm:mt-20" style={{ '--hero-delay': '600ms' } as CSSProperties}>
          <MockupApp />
        </div>
      </section>

      {/* ===== Marquee de categorías ===== */}
      <section className="relative border-y border-white/[0.06] bg-white/[0.015] py-5" aria-hidden="true">
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <div className="marquee-track">
            {[...CATEGORIAS_MARQUEE, ...CATEGORIAS_MARQUEE].map((cat, i) => (
              <span key={i} className="mx-6 flex items-center gap-6 text-sm font-semibold tracking-wide text-slate-500">
                {cat}
                <span className="h-1 w-1 rounded-full bg-gold-500/50" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Bento de funciones ===== */}
      <section className="relative px-4 py-24 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="reveal mb-14 text-center">
            <p className="etiqueta-lujo mb-3 text-gold-400">Plataforma</p>
            <h2 className="titulo-display texto-brillo-dorado text-3xl sm:text-5xl">Todo lo que tu negocio necesita</h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-slate-400 sm:text-base">
              No es solo una tienda — es el sistema operativo completo de tu comercio digital.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES_BENTO.map((f, i) => (
              <div
                key={f.titulo}
                className={`reveal group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-gold-400/40 hover:bg-white/[0.06] hover:shadow-[0_16px_50px_rgba(0,0,0,0.6)] ${f.grande ? 'sm:col-span-2 lg:row-span-1 lg:flex lg:flex-col lg:justify-between' : ''}`}
                style={{ '--reveal-delay': `${i * 70}ms` } as CSSProperties}
              >
                <div className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gold-500/10 blur-2xl transition group-hover:bg-gold-500/20`} />
                <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-gold-400/25 bg-gold-500/10">
                  <f.icono size={20} className="text-gold-300" />
                </span>
                <h3 className="text-base font-bold text-white">{f.titulo}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">{f.texto}</p>
                {f.extra && <p className="mt-4 text-[11px] font-semibold text-gold-300/80">{f.extra}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Split compradores / vendedores ===== */}
      <section id="compradores" className="relative border-y border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent px-4 py-24 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
          {/* Compradores */}
          <div className="reveal relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm sm:p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-500/15 blur-3xl" />
            <p className="etiqueta-lujo mb-3 text-blue-300">Para compradores</p>
            <h2 className="titulo-display text-2xl text-white sm:text-3xl">Encuentra todo en un solo lugar</h2>
            <p className="mt-3 text-sm text-slate-400">Desde productos hasta servicios profesionales — todo en un solo lugar.</p>
            <ul className="mt-7 space-y-4">
              {[
                ['Marketplace con miles de productos', 'Moda, tecnología, hogar, belleza y más.'],
                ['Reserva servicios sin llamadas', 'Fecha, hora y datos reales — sin esperas.'],
                ['Compra completa por tienda', 'Varios productos en un solo pedido.'],
                ['Chat directo con el vendedor', 'Preguntas y coordinación integradas.'],
                ['Pago seguro con PayPal', 'Respaldo global donde esté disponible.'],
              ].map(([titulo, texto]) => (
                <li key={titulo} className="flex items-start gap-3">
                  <BadgeCheck size={18} className="mt-0.5 shrink-0 text-blue-300" />
                  <div>
                    <p className="text-sm font-bold text-white">{titulo}</p>
                    <p className="text-xs text-slate-400">{texto}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link href={APP_URL} className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-blue-300 transition hover:text-blue-200">
              Explorar como comprador <ArrowUpRight size={16} />
            </Link>
          </div>
          {/* Vendedores */}
          <div id="vendedores" className="reveal relative overflow-hidden rounded-3xl border border-gold-400/20 bg-gradient-to-br from-gold-500/[0.07] to-transparent p-8 backdrop-blur-sm sm:p-10" style={{ '--reveal-delay': '120ms' } as CSSProperties}>
            <div className="pointer-events-none absolute -left-16 -bottom-16 h-48 w-48 rounded-full bg-gold-500/15 blur-3xl" />
            <p className="etiqueta-lujo mb-3 text-gold-300">Para vendedores</p>
            <h2 className="titulo-display text-2xl text-white sm:text-3xl">Tu negocio digital, en serio</h2>
            <p className="mt-3 text-sm text-slate-400">Convierte tu catálogo de WhatsApp en una tienda profesional con herramientas pensadas para tu rubro.</p>
            <ul className="mt-7 space-y-4">
              {[
                ['Tu propia tienda online', 'Link único para compartir por WhatsApp o redes.'],
                ['Modo Profesional a la medida', '63 categorías: reservas, medidas, cotizaciones.'],
                ['Pedidos agrupados y comprobantes', 'ID único, estados y comprobante listo.'],
                ['Plan Gratuito para empezar', 'Publica y vende sin pagar nada.'],
                ['Programa de referidos', '5 días Pro por cada registro, sin límite.'],
              ].map(([titulo, texto]) => (
                <li key={titulo} className="flex items-start gap-3">
                  <Store size={18} className="mt-0.5 shrink-0 text-gold-300" />
                  <div>
                    <p className="text-sm font-bold text-white">{titulo}</p>
                    <p className="text-xs text-slate-400">{texto}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link href={`${APP_URL}/registro`} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gold-500 px-6 py-3 text-sm font-bold text-[#111318] transition hover:bg-gold-400">
              Crear mi tienda ahora <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== Cómo funciona ===== */}
      <section id="como-funciona" className="relative px-4 py-24 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="reveal mb-14 text-center">
            <p className="etiqueta-lujo mb-3 text-gold-400">Cómo funciona</p>
            <h2 className="titulo-display texto-brillo-dorado text-3xl sm:text-4xl">Tres pasos y estás dentro</h2>
          </div>
          <div className="relative grid gap-6 sm:grid-cols-3">
            <div className="absolute left-[16%] right-[16%] top-14 hidden h-px bg-gradient-to-r from-transparent via-gold-400/40 to-transparent sm:block" aria-hidden="true" />
            {PASOS.map((paso, i) => (
              <div key={paso.numero} className="reveal relative rounded-2xl border border-white/10 bg-white/[0.03] p-7 text-center backdrop-blur-sm" style={{ '--reveal-delay': `${i * 110}ms` } as CSSProperties}>
                <span className="relative z-10 mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-gold-400/40 bg-[#0b0d10] text-lg font-extrabold text-gold-200 shadow-[0_0_30px_rgba(196,203,211,0.15)]">
                  {paso.numero}
                </span>
                <h3 className="text-sm font-bold text-white">{paso.titulo}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{paso.texto}</p>
              </div>
            ))}
          </div>
          <div className="reveal mt-12 text-center">
            <Link
              href="/guia"
              className="group inline-flex items-center gap-2 rounded-xl border border-gold-400/30 bg-gold-500/[0.08] px-7 py-3.5 text-sm font-bold text-gold-200 transition hover:border-gold-400/60 hover:bg-gold-500/[0.15] hover:text-white"
            >
              <Store size={17} />
              ¿Vendes? Guía completa paso a paso
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <p className="mt-3 text-xs text-slate-500">6 pasos detallados, consejos de venta y preguntas frecuentes — gratis.</p>
          </div>
        </div>
      </section>

      {/* ===== CTA final ===== */}
      <section className="relative px-4 pb-24 sm:px-6">
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-gold-400/25 bg-gradient-to-br from-gold-500/[0.1] via-white/[0.03] to-blue-500/[0.08] p-10 text-center shadow-[0_0_100px_rgba(196,203,211,0.1)] backdrop-blur-sm sm:p-16">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[130%] -translate-x-1/2 rounded-full bg-gold-500/20 blur-3xl" />
          <Image src="/logo-agua.png" alt="" width={400} height={400} className="marca-fondo" style={{ opacity: 0.12 }} aria-hidden="true" />
          <h2 className="titulo-display texto-brillo-dorado relative mb-4 text-3xl sm:text-5xl">Tu tienda empieza hoy</h2>
          <p className="relative mx-auto mb-10 max-w-md text-sm text-slate-400 sm:text-base">Crea tu cuenta gratis, publica tus productos y comparte tu link. Sin instalar nada.</p>
          <div className="hero-entrada relative flex flex-col items-center justify-center gap-3 sm:flex-row" style={{ '--hero-delay': '360ms' } as CSSProperties}>
            <Link
              href={APP_URL}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 px-9 py-4 text-sm font-bold text-[#111318] shadow-[0_0_45px_rgba(196,203,211,0.3)] transition hover:bg-gold-400"
            >
              Abrir IÓN MAX
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href={`${APP_URL}/registro`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-9 py-4 text-sm font-semibold text-slate-200 transition hover:border-gold-400/40 hover:bg-white/[0.08] hover:text-white"
            >
              Quiero vender
            </Link>
          </div>
        </div>
      </section>

      {/* ===== Encuesta + Contacto ===== */}
      <section className="relative border-t border-white/[0.06] bg-white/[0.015] px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <h2 className="titulo-display text-2xl text-white sm:text-3xl">Ayúdanos a mejorar IÓN MAX</h2>
            <p className="mt-3 text-slate-400">Responde 25 preguntas rápidas y gana 5 días Pro gratis.</p>
            <Link
              href="/encuesta"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 px-8 py-4 text-sm font-bold text-[#111318] shadow-[0_0_35px_rgba(196,203,211,0.2)] transition hover:bg-gold-400"
            >
              Responder encuesta
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="mx-auto mt-12 max-w-md border-t border-white/10 pt-10 text-center">
            <Phone size={22} className="mx-auto text-gold-300" />
            <div className="mt-3">
              <h3 className="text-sm font-bold text-white">Contacto</h3>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-sm text-slate-400 transition hover:text-gold-200"
              >
                WhatsApp: 098 088 7170
              </a>
              <a
                href="mailto:ionmaxultimate@gmail.com"
                className="mt-1 block text-sm text-slate-400 transition hover:text-gold-200"
              >
                ionmaxultimate@gmail.com
              </a>
            </div>
            <div className="mt-5 flex items-center justify-center gap-5">
              {ENLACES_SOCIALES.map((red) => (
                <a key={red.clave} href={red.href} target="_blank" rel="noopener noreferrer" aria-label={red.label} className="text-slate-500 transition hover:text-gold-200" title="@ionmaxultimate">
                  {ICONOS_SOCIALES[red.clave]}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Guía del vendedor ===== */}
      <section className="relative border-t border-white/[0.06] px-4 py-20 sm:px-6">
        <div className="reveal relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-gold-400/20 bg-gradient-to-br from-gold-500/[0.08] via-white/[0.02] to-transparent p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gold-500/15 blur-3xl" aria-hidden="true" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="etiqueta-lujo mb-3 text-gold-400">Para vendedores</p>
              <h2 className="titulo-display text-2xl text-white sm:text-4xl">¿Nunca has vendido online?<br />Te enseñamos en 6 pasos</h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
                Desde crear tu cuenta hasta cobrar tu primer pedido: guía completa con consejos, preguntas frecuentes y ejemplos reales. Gratis y en español.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/guia"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 px-7 py-3.5 text-sm font-bold text-[#111318] shadow-[0_0_35px_rgba(196,203,211,0.25)] transition hover:bg-gold-400"
                >
                  Leer la guía gratis
                  <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href={`${APP_URL}/registro`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-gold-400/40 hover:bg-white/[0.08] hover:text-white"
                >
                  Crear mi cuenta
                </Link>
              </div>
            </div>
            <ol className="grid gap-2.5">
              {[
                'Crea tu cuenta gratis',
                'Configura tu tienda y perfil',
                'Publica tu primer producto',
                'Recibe y gestiona pedidos',
                'Cobra con PayPal o contra entrega',
                'Haz crecer tu tienda con referidos',
              ].map((paso, i) => (
                <li key={paso} className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-black/30 px-4 py-3 backdrop-blur-sm">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-gold-400/40 bg-gold-500/10 text-[11px] font-extrabold text-gold-300">
                    {i + 1}
                  </span>
                  <span className="text-[13px] font-semibold text-slate-300">{paso}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="relative border-t border-white/[0.06] bg-black px-4 py-10 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <Image src="/logo.png" alt="IÓN MAX" width={26} height={26} className="h-7 w-7 rounded-lg object-contain" />
            <span className="text-sm font-bold tracking-wide text-white">IÓN MAX</span>
          </div>
          <p className="text-center text-xs text-slate-500">© <AnioActual /> IÓN MAX - ULTIMATE — Disponible en América — compra, vende y reserva. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4">
            {ENLACES_SOCIALES.map((red) => (
              <a key={red.clave} href={red.href} target="_blank" rel="noopener noreferrer" aria-label={red.label} className="text-slate-500 transition hover:text-white" title="@ionmaxultimate">
                {ICONOS_SOCIALES[red.clave]}
              </a>
            ))}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp IÓN MAX" className="text-slate-500 transition hover:text-white" title="WhatsApp">
              <MessageCircle size={18} />
            </a>
          </div>
          <div className="flex gap-5 text-xs text-slate-400">
            <Link href={`${APP_URL}/politicas`} className="transition hover:text-white">Políticas</Link>
            <a href={`${APP_URL}/marketplace`} className="transition hover:text-white">Marketplace</a>
            <a href={`${APP_URL}/registro`} className="transition hover:text-white">Vender</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
