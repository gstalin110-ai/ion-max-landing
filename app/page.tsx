import Image from 'next/image';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import {
  ArrowRight, Globe,
  BadgeCheck, Phone, Store, ShoppingBag, CalendarDays, MessageCircle,
  Wallet, Gift, Sparkles, CreditCard, Package, Zap, ShieldCheck, Users,
} from 'lucide-react';
import AnioActual from './AnioActual';
import PopupEncuesta from './components/PopupEncuesta';
import BotonInstalarPwa from './components/BotonInstalarPwa';

const APP_URL = 'https://app.ionmaxultimate.com';
const WHATSAPP_URL = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_ADMIN ?? '593980887170'}`;

const PARA_COMPRADORES = [
  { icono: ShoppingBag, titulo: 'Marketplace con miles de productos', texto: 'Explora el catálogo de tiendas de todo tipo: moda, tecnología, hogar, belleza y más.' },
  { icono: CalendarDays, titulo: 'Agenda servicios sin llamadas', texto: 'Restaurantes, spas, consultorios y profesionales: confirma con fecha, hora y datos reales — sin llamadas ni esperas.' },
  { icono: Package, titulo: 'Compra completa por tienda', texto: 'Arma tu pedido con varios productos de una misma tienda y envíalo en un solo mensaje.' },
  { icono: MessageCircle, titulo: 'Chat directo con el vendedor', texto: 'Preguntas, negociación y coordinación de entrega en un chat privado e integrado.' },
  { icono: CreditCard, titulo: 'Pago seguro con PayPal', texto: 'Compra planes y servicios con el respaldo de PayPal donde esté disponible.' },
];

const PARA_VENDEDORES = [
  { icono: Store, titulo: 'Tu propia tienda online', texto: 'Catálogo con fotos, precios y descripción. Tu link único para compartir por WhatsApp o redes.' },
  { icono: Sparkles, titulo: 'Modo Profesional con herramientas a la medida', texto: '63 categorías de negocio: reservas con fecha y personas, medidas a medida, cotizaciones de eventos, agenda de citas y más.' },
  { icono: Package, titulo: 'Pedidos agrupados y comprobantes', texto: 'Cada pedido llega organizado a tu panel con ID único, estados y comprobante listo.' },
  { icono: Wallet, titulo: 'Plan Gratuito para empezar', texto: 'Publica y vende sin pagar nada. Mejora a Premium cuando lo necesites.' },
  { icono: Gift, titulo: 'Programa de referidos', texto: 'Comparte tu link: tú y tu invitado reciben 5 días de Premium cada uno, y ambos ganan +17% más alcance en productos, publicaciones y tienda. Se acumulan sin límite.' },
];

const PASOS = [
  { numero: '01', titulo: 'Crea tu cuenta', texto: 'Registro gratis con Google o correo. Verificación de edad incluida.' },
  { numero: '02', titulo: 'Publica o explora', texto: 'Vendedores: sube tus productos y activa tu tienda. Compradores: explora y reserva.' },
  { numero: '03', titulo: 'Vende y crece', texto: 'Recibe pedidos y solicitudes en tu panel, compártelos por WhatsApp y gana con referidos.' },
];

const VALORES = [
  { icono: Zap, titulo: 'Rápido por diseño', texto: 'App web instantánea, sin descargas. Funciona en cualquier navegador del planeta.' },
  { icono: ShieldCheck, titulo: 'Pagos protegidos', texto: 'PayPal y pago contra entrega con comprobantes verificados en cada pedido.' },
  { icono: Users, titulo: 'Comunidad que crece', texto: 'Compradores y vendedores de toda América conectados en una sola red.' },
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

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#050507] text-slate-200">
      {/* Fondo futurista: auroras + grid */}
      <div className="pointer-events-none fixed inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(96,165,250,0.14),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_85%_30%,rgba(196,203,211,0.07),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_35%_at_10%_75%,rgba(59,130,246,0.08),transparent_55%)]" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse 90% 60% at 50% 0%, black 30%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 90% 60% at 50% 0%, black 30%, transparent 75%)',
          }}
        />
      </div>

      <PopupEncuesta />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo.png" alt="IÓN MAX" width={40} height={40} className="h-10 w-10 rounded-xl object-contain" />
            <span className="titulo-display text-xl font-extrabold tracking-[0.14em] text-white">IÓN MAX</span>
            <span className="etiqueta-lujo hidden text-gold-400/80 sm:inline">Ultimate</span>
          </Link>
          <div className="flex items-center gap-2">
            <BotonInstalarPwa variant="navbar" />
            <Link
              href={APP_URL}
              className="inline-flex items-center gap-2 rounded-lg bg-gold-500 px-4 py-2 text-sm font-bold text-[#111318] transition hover:bg-gold-400"
            >
              Entrar a la App
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative px-4 pb-20 pt-36 sm:px-6 sm:pb-28 sm:pt-44">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(96,165,250,0.16),transparent_55%)]" />
        <Image src="/logo-agua.png" alt="" width={640} height={640} className="marca-fondo" aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="hero-entrada mb-7 inline-flex items-center gap-2 rounded-full border border-gold-400/25 bg-gold-500/[0.07] px-4 py-1.5 backdrop-blur" style={{ '--hero-delay': '0ms' } as CSSProperties}>
            <BadgeCheck size={14} className="text-gold-300" />
            <span className="text-xs font-semibold tracking-wide text-gold-200">Marketplace — compra, vende y reserva</span>
          </div>
          <h1 className="hero-entrada titulo-display texto-brillo-dorado mb-6 text-4xl leading-[1.08] sm:text-6xl lg:text-7xl" style={{ '--hero-delay': '120ms' } as CSSProperties}>
            Todo tu comercio,
            <br />
            en una sola app
          </h1>
          <p className="hero-entrada mx-auto mb-10 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg" style={{ '--hero-delay': '240ms' } as CSSProperties}>
            IÓN MAX conecta compradores con negocios de todo tipo.
            Explora productos, encuentra servicios y vende con tu propia tienda online — gratis.
          </p>
          <div className="hero-entrada flex flex-col items-center justify-center gap-3 sm:flex-row" style={{ '--hero-delay': '360ms' } as CSSProperties}>
            <Link
              href={APP_URL}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold-500 px-8 py-4 text-sm font-bold text-[#111318] shadow-[0_0_40px_rgba(196,203,211,0.25)] transition hover:bg-gold-400 hover:shadow-[0_0_55px_rgba(196,203,211,0.4)] sm:w-auto"
            >
              <Globe size={18} />
              Explorar la App
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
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
          <p className="hero-entrada mt-6 text-[11px] text-slate-500" style={{ '--hero-delay': '480ms' } as CSSProperties}>
            Sin costo para empezar · Funciona en cualquier navegador · Instalable como app · Disponible en toda América
          </p>
        </div>
      </section>

      {/* Barra de valores */}
      <section className="relative border-y border-white/10 bg-white/[0.02] px-4 py-14 sm:px-6">
        <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-3">
          {VALORES.map((item, i) => (
            <div key={item.titulo} className="reveal flex items-start gap-4" style={{ '--reveal-delay': `${i * 90}ms` } as CSSProperties}>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold-400/25 bg-gold-500/[0.08]">
                <item.icono size={20} className="text-gold-300" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-white">{item.titulo}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.texto}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Para compradores */}
      <section className="relative px-4 py-20 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="reveal mb-12 text-center">
            <p className="etiqueta-lujo mb-3 text-gold-400">Para compradores</p>
            <h2 className="titulo-display texto-brillo-dorado text-3xl sm:text-4xl">Encuentra todo en un solo lugar</h2>
            <p className="mx-auto mt-4 max-w-lg text-sm text-slate-400">
              Desde productos hasta servicios profesionales — todo en un solo lugar.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PARA_COMPRADORES.map((item, i) => (
              <div key={item.titulo} className="reveal group rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-gold-400/40 hover:bg-white/[0.06] hover:shadow-[0_12px_40px_rgba(0,0,0,0.5)]" style={{ '--reveal-delay': `${i * 70}ms` } as CSSProperties}>
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] transition group-hover:border-gold-400/40 group-hover:bg-gold-500/10">
                  <item.icono size={20} className="text-gold-300" />
                </span>
                <h3 className="text-sm font-bold text-white">{item.titulo}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{item.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Para vendedores */}
      <section className="relative border-y border-white/10 bg-gradient-to-b from-white/[0.02] to-transparent px-4 py-20 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="reveal mb-12 text-center">
            <p className="etiqueta-lujo mb-3 text-gold-400">Para vendedores</p>
            <h2 className="titulo-display texto-brillo-dorado text-3xl sm:text-4xl">Tu negocio digital, en serio</h2>
            <p className="mx-auto mt-4 max-w-lg text-sm text-slate-400">
              Convierte tu catálogo de WhatsApp en una tienda profesional con herramientas pensadas para tu rubro.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PARA_VENDEDORES.map((item, i) => (
              <div key={item.titulo} className="reveal group rounded-2xl border border-gold-400/15 bg-gold-500/[0.04] p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-gold-400/45 hover:bg-gold-500/[0.08] hover:shadow-[0_12px_40px_rgba(0,0,0,0.5)]" style={{ '--reveal-delay': `${i * 70}ms` } as CSSProperties}>
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-gold-400/25 bg-gold-500/10">
                  <item.icono size={20} className="text-gold-300" />
                </span>
                <h3 className="text-sm font-bold text-white">{item.titulo}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{item.texto}</p>
              </div>
            ))}
          </div>
          <div className="reveal mt-10 flex justify-center">
            <Link
              href={`${APP_URL}/registro`}
              className="group inline-flex items-center gap-2 rounded-xl bg-gold-500 px-8 py-4 text-sm font-bold text-[#111318] shadow-[0_0_35px_rgba(196,203,211,0.2)] transition hover:bg-gold-400"
            >
              <Store size={17} />
              Crear mi tienda ahora
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Plataformas */}
      <section className="relative border-y border-white/10 bg-white/[0.02] px-4 py-20 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="reveal mb-12 text-center">
            <p className="etiqueta-lujo mb-3 text-gold-400">Disponible en</p>
            <h2 className="titulo-display texto-brillo-dorado text-3xl sm:text-4xl">La App IÓN MAX</h2>
            <p className="mx-auto mt-4 max-w-lg text-sm text-slate-400">
              Marketplace, tienda y panel de gestión — disponible como app web.
            </p>
          </div>

          <div className="mx-auto grid max-w-sm grid-cols-1 gap-4">
            <a
              href={APP_URL}
              className="group relative flex flex-col items-center gap-3 rounded-2xl border border-gold-400/25 bg-gold-500/[0.06] p-8 text-center backdrop-blur-sm transition hover:border-gold-400/50 hover:bg-gold-500/[0.1] hover:shadow-[0_0_40px_rgba(196,203,211,0.15)]"
            >
              <span className="absolute right-4 top-4 rounded-full bg-gold-500 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wider text-[#111318]">Disponible</span>
              <Globe size={36} className="text-gold-300" />
              <div>
                <p className="text-sm font-bold text-white">App Web</p>
                <p className="text-[11px] text-slate-400">Cualquier navegador</p>
              </div>
            </a>
            <BotonInstalarPwa variant="card" />
          </div>

          <p className="reveal mt-8 text-center text-xs text-slate-500">
            La app web funciona en todos los dispositivos y se puede instalar en la pantalla de inicio como app.
          </p>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="relative px-4 py-20 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="reveal mb-12 text-center">
            <p className="etiqueta-lujo mb-3 text-gold-400">Cómo funciona</p>
            <h2 className="titulo-display texto-brillo-dorado text-3xl sm:text-4xl">Tres pasos y estás dentro</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {PASOS.map((paso, i) => (
              <div key={paso.numero} className="reveal relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-7 text-center backdrop-blur-sm" style={{ '--reveal-delay': `${i * 90}ms` } as CSSProperties}>
                <span className="pointer-events-none absolute -right-4 -top-6 text-[88px] font-extrabold leading-none text-white/[0.04] select-none">{paso.numero}</span>
                <span className="relative mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-gold-400/30 bg-gold-500/10 text-sm font-extrabold text-gold-200">
                  {paso.numero}
                </span>
                <h3 className="relative text-sm font-bold text-white">{paso.titulo}</h3>
                <p className="relative mt-2 text-xs leading-relaxed text-slate-400">{paso.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="relative px-4 pb-24 sm:px-6">
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-gold-400/20 bg-gradient-to-br from-gold-500/[0.08] via-white/[0.03] to-blue-500/[0.06] p-10 text-center shadow-[0_0_80px_rgba(196,203,211,0.08)] backdrop-blur-sm sm:p-14">
          <Image src="/logo-agua.png" alt="" width={400} height={400} className="marca-fondo" style={{ opacity: 0.1 }} aria-hidden="true" />
          <h2 className="titulo-display texto-brillo-dorado relative mb-4 text-3xl sm:text-4xl">Tu tienda empieza hoy</h2>
          <p className="relative mb-9 text-sm text-slate-400 sm:text-base">Crea tu cuenta gratis, publica tus productos y comparte tu link. Sin instalar nada.</p>
          <div className="hero-entrada relative flex flex-col items-center justify-center gap-3 sm:flex-row" style={{ '--hero-delay': '360ms' } as CSSProperties}>
            <Link
              href={APP_URL}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 px-8 py-4 text-sm font-bold text-[#111318] shadow-[0_0_40px_rgba(196,203,211,0.25)] transition hover:bg-gold-400"
            >
              Abrir IÓN MAX
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href={`${APP_URL}/registro`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-8 py-4 text-sm font-semibold text-slate-200 transition hover:border-gold-400/40 hover:bg-white/[0.08] hover:text-white"
            >
              Quiero vender
            </Link>
          </div>
        </div>
      </section>

      {/* Encuesta + Contacto */}
      <section className="relative border-t border-white/10 bg-white/[0.02] px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <h2 className="titulo-display text-2xl text-white sm:text-3xl">Ayúdanos a mejorar IÓN MAX · Tienda Online</h2>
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

      {/* Footer */}
      <footer className="relative border-t border-white/10 bg-black px-4 py-10 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <Image src="/logo.png" alt="IÓN MAX" width={28} height={28} className="h-7 w-7 rounded-lg object-contain" />
            <span className="text-sm font-bold tracking-wide text-white">IÓN MAX</span>
          </div>
          <p className="text-center text-xs text-slate-500">© <AnioActual /> IÓN MAX - ULTIMATE — Disponible en toda América — compra, vende y reserva. Todos los derechos reservados.</p>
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
