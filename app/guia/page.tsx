import Image from 'next/image';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowRight, Store, UserPlus, Settings, Package, ClipboardList,
  Wallet, TrendingUp, CheckCircle2, MessageCircle,
  Camera, Share2, Users, CalendarDays,
} from 'lucide-react';
import AnioActual from '../AnioActual';

const APP_URL = 'https://app.ionmaxultimate.com';
const WHATSAPP_URL = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_ADMIN ?? '593980887170'}`;

export const metadata: Metadata = {
  title: 'Guía del vendedor — IÓN MAX',
  description: 'Aprende a vender en IÓN MAX paso a paso: crea tu cuenta, configura tu tienda, publica productos, gestiona pedidos y cobra. Guía completa para vendedores.',
  metadataBase: new URL('https://ionmaxultimate.com'),
  alternates: { canonical: 'https://ionmaxultimate.com/guia' },
  openGraph: {
    title: 'Guía del vendedor — IÓN MAX',
    description: 'Crea tu tienda, publica productos y empieza a vender en minutos. Guía paso a paso.',
    url: 'https://ionmaxultimate.com/guia',
    siteName: 'IÓN MAX',
    images: [{ url: '/logo.png', width: 1200, height: 630 }],
  },
};

const PASOS_VENDEDOR = [
  {
    icono: UserPlus,
    numero: '01',
    titulo: 'Crea tu cuenta gratis',
    texto: 'Entra a la app y toca "Quiero vender". Regístrate con tu correo o con Google en menos de un minuto. La app verifica que seas mayor de edad y te lleva directo a tu panel privado.',
    tips: [
      'Usa el mismo correo que revisas seguido — ahí llegan los avisos de pedidos',
      'Con Google es aún más rápido: un clic y entras',
    ],
  },
  {
    icono: Settings,
    numero: '02',
    titulo: 'Configura tu tienda y perfil',
    texto: 'En "Mi cuenta" y "Perfil" completa lo esencial: nombre de tu tienda, logo, foto de portada, descripción de qué vendes, tu WhatsApp de contacto y tu ubicación. Tu tienda queda con un link único para compartir.',
    tips: [
      'El WhatsApp es clave: los compradores te escriben directo para preguntar',
      'Tu link de tienda se ve así: ionmaxultimate.com/vendedor/tu-nombre — compártelo en tus redes',
      'Activa PayPal si quieres cobro en línea, o deja el pago contra entrega con comprobante',
    ],
  },
  {
    icono: Camera,
    numero: '03',
    titulo: 'Publica tu primer producto',
    texto: 'Ve a "Catálogo" (admin) o "Mis productos" y toca subir. Agrega fotos claras, nombre, categoría, precio (y precio promo si aplica), descripción honesta y especificaciones. Marca "envío gratis" si lo ofreces.',
    tips: [
      'Las fotos venden: usa buena luz y fondo limpio, varias ángulos',
      'El precio promo con tachado llama la atención en el marketplace',
      'Si tu rubro es servicios (estética, taller, comida), activa el Modo Profesional en tu perfil',
    ],
  },
  {
    icono: Package,
    numero: '04',
    titulo: 'Recibe y gestiona pedidos',
    texto: 'Cuando alguien compra, el pedido llega a tu panel con un ID único y estado claro: pendiente → confirmado → enviado → entregado. Desde ahí respondes al comprador por el chat integrado o por WhatsApp.',
    tips: [
      'Cambia el estado del pedido apenas confirmes — el comprador lo ve en tiempo real',
      'Responde rápido: los compradores eligen al vendedor que contesta primero',
      'El chat de la app es gratis e ilimitado — úsalo para coordinar entrega',
    ],
  },
  {
    icono: Wallet,
    numero: '05',
    titulo: 'Cobra de forma segura',
    texto: 'Dos caminos: PayPal (configuras tu client ID en la sección de pagos y el comprador paga en línea) o pago contra entrega, donde el comprador te envía el comprobante y tú lo verificas desde el panel.',
    tips: [
      'Con PayPal el dinero llega directo a tu cuenta — sin intermediarios',
      'El comprobante de pago contra entrega se guarda organizado por pedido',
      'Nunca confirmes un pedido sin verificar el pago o la entrega',
    ],
  },
  {
    icono: TrendingUp,
    numero: '06',
    titulo: 'Promociona tu tienda y gana clientes',
    texto: 'Tu tienda tiene un enlace personalizado único — úsalo como tu valla publicitaria digital. Compártelo por WhatsApp, Instagram, TikTok, Facebook o donde estén tus clientes: cada clic es una visita a tu vitrina y cada visita puede ser una venta. También promociona productos sueltos con el botón compartir de cada publicación.',
    tips: [
      'Tu enlace se ve así: ionmaxultimate.com/vendedor/tu-nombre — ponlo en tu bio, estados y estados de WhatsApp',
      'Cada producto tiene su propio enlace: compártelo directo en tus estados para generar visitas masivas',
      'Las historias y lives te ponen primero en el feed — úsalos para mostrar novedades y ofertas',
      'Tu link de referido suma 5 días Pro por cada persona que se registre — se acumulan sin límite',
      'Vendedores con más actividad aparecen primero en las recomendaciones del marketplace',
    ],
  },
];

const CONSEJOS = [
  { icono: Camera, texto: 'Fotos reales y nítidas: nada de capturas de internet. El comprador quiere ver exactamente lo que recibe.' },
  { icono: MessageCircle, texto: 'Responde en minutos. Un chat activo duplica las probabilidades de venta.' },
  { icono: Wallet, texto: 'Ofrece envío gratis en al menos un producto: es el filtro #1 de compradores en marketplaces.' },
  { icono: ClipboardList, texto: 'Mantén tus estados de pedido al día. Un pedido "entregado" que sigue "pendiente" genera reclamos.' },
  { icono: Share2, texto: 'Tu link de tienda + WhatsApp + Instagram = tus mejores canales de venta. Compártelo en todas partes.' },
  { icono: CalendarDays, texto: 'Publica seguido: productos nuevos y historias mantienen tu tienda visible en el feed.' },
];

const FAQ_VENDEDOR = [
  {
    p: '¿Cuánto cuesta vender en IÓN MAX?',
    r: 'Nada para empezar. Crear cuenta, publicar productos y recibir pedidos es gratis. Los planes Pro agregan beneficios como más días de referido y funciones extra — puedes probarlos gratis.',
  },
  {
    p: '¿La app se queda con comisión de mis ventas?',
    r: 'No cobramos comisión por venta ni por publicar. El pago es directo entre comprador y vendedor (PayPal o contra entrega).',
  },
  {
    p: '¿Necesito saber de tecnología?',
    r: 'No. Todo se maneja desde el navegador del celular o la computadora — sin instalar nada. Si sabes usar WhatsApp, puedes vender aquí.',
  },
  {
    p: '¿Cómo me pagan los compradores?',
    r: 'Dos formas: PayPal (cobro en línea directo a tu cuenta) o pago contra entrega, donde el comprador te transfiere y te envía el comprobante por el chat.',
  },
  {
    p: '¿Puedo vender servicios, no solo productos?',
    r: 'Sí. IÓN MAX soporta productos físicos, comida, servicios y reservas. Activa el Modo Profesional en tu perfil para herramientas específicas de tu rubro (citas, cotizaciones, medidas).',
  },
];

export default function GuiaVendedor() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050507] text-slate-200">
      {/* Fondo ambiental */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-gold-500/[0.06] blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[500px] rounded-full bg-blue-600/[0.05] blur-[100px]" />
      </div>

      {/* ===== Navbar ===== */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] bg-black/50 backdrop-blur-2xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo.png" alt="IÓN MAX" width={38} height={38} className="h-9 w-9 rounded-xl object-contain" />
            <span className="flex flex-col justify-center leading-none">
              <span className="titulo-display text-lg font-extrabold tracking-[0.16em] text-white">IÓN MAX <span className="text-gold-300">ULTIMATE</span></span>
              <span className="mt-0.5 hidden text-[8px] font-bold uppercase tracking-[0.3em] text-slate-500 sm:block">Tienda Online</span>
            </span>
          </Link>
          <div className="hidden items-center gap-7 text-[13px] font-semibold text-slate-400 md:flex">
            <Link href="/" className="transition hover:text-white">Inicio</Link>
            <Link href="/encuesta" className="transition hover:text-white">Comunidad</Link>
          </div>
          <Link
            href={APP_URL}
            className="brillo-borde inline-flex items-center gap-2 rounded-lg bg-gold-500 px-4 py-2 text-sm font-bold text-[#111318] transition hover:bg-gold-400"
          >
            Entrar a la App
            <ArrowRight size={16} />
          </Link>
        </div>
      </nav>

      {/* ===== Hero ===== */}
      <section className="relative px-4 pb-14 pt-36 text-center sm:px-6 sm:pt-44">
        <div className="mx-auto max-w-3xl">
          <div className="hero-entrada mb-6 inline-flex items-center gap-2 rounded-full border border-gold-400/25 bg-gold-500/[0.07] px-4 py-1.5 backdrop-blur" style={{ '--hero-delay': '0ms' } as CSSProperties}>
            <Store size={14} className="text-gold-300" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-300">Guía del vendedor</span>
          </div>
          <h1 className="titulo-display texto-brillo-dorado hero-entrada text-4xl sm:text-6xl" style={{ '--hero-delay': '120ms' } as CSSProperties}>
            Vende en IÓN MAX<br className="hidden sm:block" /> en 6 pasos
          </h1>
          <p className="hero-entrada mx-auto mt-6 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base" style={{ '--hero-delay': '240ms' } as CSSProperties}>
            Desde cero hasta tu primera venta: crea la cuenta, arma tu tienda, publica productos y empieza a cobrar. Todo desde el navegador, gratis.
          </p>
          <div className="hero-entrada mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row" style={{ '--hero-delay': '360ms' } as CSSProperties}>
            <Link
              href={`${APP_URL}/registro`}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 px-9 py-4 text-sm font-bold text-[#111318] shadow-[0_0_45px_rgba(196,203,211,0.3)] transition hover:bg-gold-400"
            >
              Crear mi cuenta gratis
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#pasos"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-9 py-4 text-sm font-semibold text-slate-200 transition hover:border-gold-400/40 hover:bg-white/[0.08] hover:text-white"
            >
              Ver la guía
            </a>
          </div>
        </div>
      </section>

      {/* ===== Pasos ===== */}
      <section id="pasos" className="relative px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="reveal mb-14 text-center">
            <p className="etiqueta-lujo mb-3 text-gold-400">Paso a paso</p>
            <h2 className="titulo-display text-2xl text-white sm:text-4xl">De cero a tu primera venta</h2>
            <p className="mx-auto mt-4 max-w-lg text-sm text-slate-400">Sigue estos seis pasos en orden. Cada uno toma minutos, no horas.</p>
          </div>

          <div className="space-y-6">
            {PASOS_VENDEDOR.map((paso, i) => {
              const Icono = paso.icono;
              return (
                <article
                  key={paso.numero}
                  className="reveal relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-sm sm:p-9"
                  style={{ '--reveal-delay': `${i * 80}ms` } as CSSProperties}
                >
                  <div className="flex flex-col gap-5 sm:flex-row sm:gap-8">
                    <div className="flex shrink-0 items-start gap-4 sm:w-56 sm:flex-col">
                      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-gold-400/40 bg-[#0b0d10] text-gold-200 shadow-[0_0_30px_rgba(196,203,211,0.12)]">
                        <Icono size={24} />
                      </span>
                      <div>
                        <span className="text-xs font-extrabold tracking-[0.25em] text-gold-400/70">PASO {paso.numero}</span>
                        <h3 className="mt-1 text-lg font-bold text-white">{paso.titulo}</h3>
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm leading-relaxed text-slate-300">{paso.texto}</p>
                      <ul className="mt-4 space-y-2.5">
                        {paso.tips.map((tip) => (
                          <li key={tip} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-slate-400">
                            <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-400/80" />
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Tu tienda digital ===== */}
      <section className="relative border-y border-white/[0.06] bg-white/[0.015] px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <div className="reveal mb-12 text-center">
            <p className="etiqueta-lujo mb-3 text-gold-400">Tu tienda digital</p>
            <h2 className="titulo-display text-2xl text-white sm:text-3xl">Un solo lugar para tu negocio completo</h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-slate-400">
              IÓN MAX no es solo un catálogo: es tu tienda digital — vitrina, caja registradora y canal de publicidad en un mismo lugar.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icono: Share2,
                titulo: 'Tu enlace personalizado',
                texto: 'ionmaxultimate.com/vendedor/tu-nombre — tu dirección web propia, gratis para siempre. Ponla en tu bio, tarjetas y estados.',
              },
              {
                icono: Camera,
                titulo: 'Promociona cada producto',
                texto: 'Cada publicación tiene botón de compartir. Pega el enlace en WhatsApp, historias o grupos: cada clic es una visita a tu tienda.',
              },
              {
                icono: Users,
                titulo: 'Visitas que se convierten',
                texto: 'Quien llega desde tu enlace ve tu catálogo completo, te escribe por chat y compra sin instalar nada. Tu publicidad trabaja 24/7.',
              },
              {
                icono: CalendarDays,
                titulo: 'Presencia constante',
                texto: 'Historias, lives y productos nuevos mantienen tu tienda visible en el feed del marketplace todos los días.',
              },
            ].map((c, i) => {
              const Icono = c.icono;
              return (
                <div
                  key={c.titulo}
                  className="reveal rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6"
                  style={{ '--reveal-delay': `${i * 70}ms` } as CSSProperties}
                >
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-gold-400/30 bg-gold-500/[0.08] text-gold-300">
                    <Icono size={20} />
                  </span>
                  <h3 className="text-sm font-bold text-white">{c.titulo}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-400">{c.texto}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Consejos ===== */}
      <section className="relative border-y border-white/[0.06] bg-white/[0.015] px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <div className="reveal mb-12 text-center">
            <p className="etiqueta-lujo mb-3 text-gold-400">Consejos de oro</p>
            <h2 className="titulo-display text-2xl text-white sm:text-3xl">Lo que más vende</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CONSEJOS.map((c, i) => {
              const Icono = c.icono;
              return (
                <div
                  key={c.texto}
                  className="reveal flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5"
                  style={{ '--reveal-delay': `${i * 60}ms` } as CSSProperties}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold-400/30 bg-gold-500/[0.08] text-gold-300">
                    <Icono size={18} />
                  </span>
                  <p className="text-[13px] leading-relaxed text-slate-400">{c.texto}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="relative px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <div className="reveal mb-10 text-center">
            <p className="etiqueta-lujo mb-3 text-gold-400">Dudas frecuentes</p>
            <h2 className="titulo-display text-2xl text-white sm:text-3xl">Preguntas de vendedores</h2>
          </div>
          <div className="space-y-4">
            {FAQ_VENDEDOR.map((f, i) => (
              <details
                key={f.p}
                className="reveal group rounded-2xl border border-white/10 bg-white/[0.03] open:border-gold-400/30"
                style={{ '--reveal-delay': `${i * 50}ms` } as CSSProperties}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-sm font-bold text-white marker:hidden [&::-webkit-details-marker]:hidden">
                  {f.p}
                  <span className="shrink-0 text-gold-300 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="border-t border-white/[0.06] px-6 py-5 text-[13px] leading-relaxed text-slate-400">{f.r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="relative px-4 pb-24 sm:px-6">
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-gold-400/25 bg-gradient-to-br from-gold-500/[0.1] via-white/[0.03] to-blue-500/[0.08] p-10 text-center shadow-[0_0_100px_rgba(196,203,211,0.1)] backdrop-blur-sm sm:p-14">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[130%] -translate-x-1/2 rounded-full bg-gold-500/20 blur-3xl" />
          <Users size={40} className="relative mx-auto mb-5 text-gold-300" />
          <h2 className="titulo-display texto-brillo-dorado relative mb-4 text-3xl sm:text-5xl">¿Listo para vender?</h2>
          <p className="relative mx-auto mb-9 max-w-md text-sm text-slate-400 sm:text-base">
            Crea tu cuenta gratis, sube tu primer producto y comparte tu link. En minutos tu tienda está abierta.
          </p>
          <div className="hero-entrada relative flex flex-col items-center justify-center gap-3 sm:flex-row" style={{ '--hero-delay': '200ms' } as CSSProperties}>
            <Link
              href={`${APP_URL}/registro`}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 px-9 py-4 text-sm font-bold text-[#111318] shadow-[0_0_45px_rgba(196,203,211,0.3)] transition hover:bg-gold-400"
            >
              Crear mi tienda gratis
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-9 py-4 text-sm font-semibold text-slate-200 transition hover:border-gold-400/40 hover:bg-white/[0.08] hover:text-white"
            >
              <MessageCircle size={18} />
              Hablar con soporte
            </a>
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
          <p className="text-center text-xs text-slate-500">© <AnioActual /> IÓN MAX - ULTIMATE — Guía del vendedor. Todos los derechos reservados.</p>
          <div className="flex gap-5 text-xs text-slate-400">
            <Link href="/" className="transition hover:text-white">Inicio</Link>
            <Link href={`${APP_URL}/politicas`} className="transition hover:text-white">Políticas</Link>
            <Link href={`${APP_URL}/marketplace`} className="transition hover:text-white">Marketplace</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
