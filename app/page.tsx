import Image from 'next/image';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import {
  ArrowRight, Globe,
  BadgeCheck, Phone, Store, ShoppingBag, CalendarDays, MessageCircle,
  Wallet, Gift, Sparkles, CreditCard, Package,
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
  { numero: '1', titulo: 'Crea tu cuenta', texto: 'Registro gratis con Google o correo. Verificación de edad incluida.' },
  { numero: '2', titulo: 'Publica o explora', texto: 'Vendedores: sube tus productos y activa tu tienda. Compradores: explora y reserva.' },
  { numero: '3', titulo: 'Vende y crece', texto: 'Recibe pedidos y solicitudes en tu panel, compártelos por WhatsApp y gana con referidos.' },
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
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-sky-50 to-white text-slate-900">
      <PopupEncuesta />
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-sky-900/10 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Image src="/logo-oscuro.png" alt="IÓN MAX" width={40} height={40} className="h-10 w-10 rounded-xl object-contain" />
            <span className="titulo-display text-xl font-extrabold tracking-[0.14em] text-slate-900">IÓN MAX - ULTIMATE</span>
          </div>
          <div className="flex items-center gap-2">
            <BotonInstalarPwa variant="navbar" />
            <Link
              href={APP_URL}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-sky-500"
            >
              Entrar a la App
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden px-4 pb-16 pt-32 sm:px-6 sm:pb-24 sm:pt-40">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(14,165,233,0.18),transparent_55%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_60%,rgba(59,130,246,0.10),transparent_50%)]" />
        <Image src="/logo-agua.png" alt="" width={640} height={640} className="marca-fondo" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl text-center">
          <div className="hero-entrada mb-6 inline-flex items-center gap-2 rounded-full border border-sky-600/25 bg-sky-600/[0.07] px-4 py-1.5" style={{ '--hero-delay': '0ms' } as CSSProperties}>
            <BadgeCheck size={14} className="text-sky-600" />
            <span className="text-xs font-semibold tracking-wide text-sky-700">Marketplace — compra, vende y reserva</span>
          </div>
          <h1 className="hero-entrada titulo-display texto-brillo-celeste mb-5 text-4xl leading-tight sm:text-5xl lg:text-6xl" style={{ '--hero-delay': '120ms' } as CSSProperties}>
            Todo tu comercio,<br />en una sola app
          </h1>
          <p className="hero-entrada mx-auto mb-9 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg" style={{ '--hero-delay': '240ms' } as CSSProperties}>
            IÓN MAX conecta compradores con negocios de todo tipo.
            Explora productos, encuentra servicios y vende con tu propia tienda online — gratis.
          </p>
          <div className="hero-entrada flex flex-col items-center justify-center gap-3 sm:flex-row" style={{ '--hero-delay': '360ms' } as CSSProperties}>
            <Link
              href={APP_URL}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-sky-600/25 transition hover:bg-sky-500 sm:w-auto"
            >
              <Globe size={18} />
              Explorar la App
              <ArrowRight size={18} />
            </Link>
            <BotonInstalarPwa variant="hero" />
          </div>
          <div className="hero-entrada mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row" style={{ '--hero-delay': '420ms' } as CSSProperties}>
            <Link
              href={`${APP_URL}/registro`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/70 px-8 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-white hover:border-sky-400 sm:w-auto"
            >
              <Store size={18} />
              Abrir mi tienda gratis
            </Link>
          </div>
          <p className="hero-entrada mt-5 text-[11px] text-slate-500" style={{ '--hero-delay': '480ms' } as CSSProperties}>
            Sin costo para empezar · Funciona en cualquier navegador · Instalable como app
          </p>
        </div>
      </section>

      {/* Para compradores */}
      <section className="border-y border-sky-900/10 bg-white/60 px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="reveal mb-10 text-center">
            <p className="etiqueta-lujo mb-2 text-sky-600">Para compradores</p>
            <h2 className="titulo-display text-3xl text-slate-900">Encuentra todo en un solo lugar</h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-slate-600">
              Desde productos hasta servicios profesionales — todo en un solo lugar.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PARA_COMPRADORES.map((item) => (
              <div key={item.titulo} className="reveal flex items-start gap-4 rounded-2xl border border-sky-900/10 bg-white p-5 shadow-sm transition hover:border-sky-400/50 hover:shadow-md hover:-translate-y-0.5">
                <item.icono size={22} className="mt-0.5 shrink-0 text-sky-600" />
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{item.titulo}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.texto}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Para vendedores */}
      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="reveal mb-10 text-center">
            <p className="etiqueta-lujo mb-2 text-sky-600">Para vendedores</p>
            <h2 className="titulo-display text-3xl text-slate-900">Tu negocio digital, en serio</h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-slate-600">
              Convierte tu catálogo de WhatsApp en una tienda profesional con herramientas pensadas para tu rubro.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PARA_VENDEDORES.map((item) => (
              <div key={item.titulo} className="reveal flex items-start gap-4 rounded-2xl border border-sky-600/15 bg-sky-600/[0.04] p-5 shadow-sm transition hover:border-sky-500/40 hover:shadow-md hover:-translate-y-0.5">
                <item.icono size={22} className="mt-0.5 shrink-0 text-sky-600" />
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{item.titulo}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.texto}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <Link
              href={`${APP_URL}/registro`}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-sky-600/25 transition hover:bg-sky-500"
            >
              <Store size={17} />
              Crear mi tienda ahora
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Plataformas */}
      <section className="border-y border-sky-900/10 bg-white/60 px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="reveal mb-10 text-center">
            <p className="etiqueta-lujo mb-2 text-sky-600">Disponible en</p>
            <h2 className="titulo-display text-3xl text-slate-900">La App IÓN MAX</h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-slate-600">
              Marketplace, tienda y panel de gestión — disponible como app web.
            </p>
          </div>

          <div className="mx-auto grid max-w-sm grid-cols-1 gap-3">
            <a
              href={APP_URL}
              className="group relative flex flex-col items-center gap-3 rounded-2xl border border-sky-600/25 bg-sky-600/[0.06] p-6 text-center transition hover:border-sky-500/50 hover:bg-sky-600/[0.1]"
            >
              <span className="absolute right-3 top-3 rounded-full bg-sky-600 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-white">Disponible</span>
              <Globe size={32} className="text-sky-600" />
              <div>
                <p className="text-sm font-bold text-slate-900">App Web</p>
                <p className="text-[11px] text-slate-600">Cualquier navegador</p>
              </div>
            </a>
            <BotonInstalarPwa variant="card" />
          </div>

          <p className="mt-6 text-center text-xs text-slate-500">
            La app web funciona en todos los dispositivos y se puede instalar en la pantalla de inicio como app.
          </p>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="reveal mb-10 text-center">
            <p className="etiqueta-lujo mb-2 text-sky-600">Cómo funciona</p>
            <h2 className="titulo-display text-3xl text-slate-900">Tres pasos y estás dentro</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {PASOS.map((paso) => (
              <div key={paso.numero} className="reveal rounded-2xl border border-sky-900/10 bg-white p-6 text-center shadow-sm">
                <span className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-sky-600/25 bg-sky-600/10 text-sm font-extrabold text-sky-700">
                  {paso.numero}
                </span>
                <h3 className="text-sm font-bold text-slate-900">{paso.titulo}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{paso.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="px-4 pb-20 sm:px-6">
        <div className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl border border-sky-600/20 bg-gradient-to-br from-sky-600/[0.08] to-sky-100/60 p-8 text-center shadow-sm sm:p-12">
          <Image src="/logo-agua.png" alt="" width={400} height={400} className="marca-fondo" style={{ opacity: 0.08 }} aria-hidden="true" />
          <h2 className="titulo-display mb-3 text-2xl text-slate-900 sm:text-3xl">Tu tienda empieza hoy</h2>
          <p className="mb-7 text-sm text-slate-600">Crea tu cuenta gratis, publica tus productos y comparte tu link. Sin instalar nada.</p>
          <div className="hero-entrada flex flex-col items-center justify-center gap-3 sm:flex-row" style={{ '--hero-delay': '360ms' } as CSSProperties}>
            <Link
              href={APP_URL}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-sky-600/25 transition hover:bg-sky-500"
            >
              Abrir IÓN MAX
              <ArrowRight size={18} />
            </Link>
            <Link
              href={`${APP_URL}/registro`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-8 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-white"
            >
              Quiero vender
            </Link>
          </div>
        </div>
      </section>

      {/* Encuesta + Contacto */}
      <section className="border-t border-sky-900/10 bg-white/50 px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Ayúdanos a mejorar IÓN MAX · Tienda Online</h2>
            <p className="mt-3 text-slate-600">Responde 25 preguntas rápidas y gana 5 días Pro gratis.</p>
            <Link
              href="/encuesta"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-sky-600/25 transition hover:bg-sky-500"
            >
              Responder encuesta
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="mx-auto mt-10 max-w-md border-t border-sky-900/10 pt-8 text-center">
            <Phone size={22} className="mx-auto text-sky-600" />
            <div className="mt-3">
              <h3 className="text-sm font-bold text-slate-900">Contacto</h3>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-sm text-slate-600 transition hover:text-sky-700"
              >
                WhatsApp: 098 088 7170
              </a>
            </div>
            <div className="mt-4 flex items-center justify-center gap-4">
              {ENLACES_SOCIALES.map((red) => (
                <a key={red.clave} href={red.href} target="_blank" rel="noopener noreferrer" aria-label={red.label} className="text-slate-500 transition hover:text-sky-600" title="@ionmaxultimate">
                  {ICONOS_SOCIALES[red.clave]}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-sky-900/10 bg-sky-950 px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <Image src="/logo-oscuro.png" alt="IÓN MAX" width={28} height={28} className="h-7 w-7 rounded-lg object-contain" />
            <span className="text-sm font-bold tracking-wide text-white">IÓN MAX</span>
          </div>
          <p className="text-xs text-sky-200/60">© <AnioActual /> IÓN MAX - ULTIMATE — Disponible en toda América — compra, vende y reserva. Todos los derechos reservados.</p>
          <div className="flex items-center gap-3">
            {ENLACES_SOCIALES.map((red) => (
              <a key={red.clave} href={red.href} target="_blank" rel="noopener noreferrer" aria-label={red.label} className="text-sky-200/60 transition hover:text-white" title="@ionmaxultimate">
                {ICONOS_SOCIALES[red.clave]}
              </a>
            ))}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp IÓN MAX" className="text-sky-200/60 transition hover:text-white" title="WhatsApp">
              <MessageCircle size={18} />
            </a>
          </div>
          <div className="flex gap-5 text-xs text-sky-200/70">
            <Link href={`${APP_URL}/politicas`} className="transition hover:text-white">Políticas</Link>
            <a href={`${APP_URL}/marketplace`} className="transition hover:text-white">Marketplace</a>
            <a href={`${APP_URL}/registro`} className="transition hover:text-white">Vender</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
