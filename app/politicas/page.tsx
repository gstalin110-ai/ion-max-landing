import Link from 'next/link';
import { ArrowLeft, FileText } from 'lucide-react';
import { SECCIONES_POLITICAS } from '@/lib/politicas-datos';

export const metadata = {
  title: 'Políticas de IÓN MAX',
  description: 'Términos y políticas de IÓN MAX: marketplace de tiendas independientes en toda América.',
};

export default function PoliticasPage() {
  return (
    <div className="min-h-screen bg-[#050507] px-3 py-6 sm:px-6 sm:py-10">
      <header className="sticky top-0 z-20 mb-6 border-b border-white/10 bg-black/70 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-2 py-3">
          <Link href="/" className="rounded-full p-2 text-slate-300 transition hover:bg-white/10 hover:text-white" aria-label="Volver">
            <ArrowLeft size={18} />
          </Link>
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-sky-400">Documento legal</p>
            <h1 className="text-lg font-extrabold leading-tight text-white">Políticas de IÓN MAX</h1>
          </div>
        </div>
      </header>

      {/* Hoja documento */}
      <main className="mx-auto max-w-3xl rounded-lg bg-white px-6 py-10 shadow-[0_10px_40px_rgba(0,0,0,0.5)] sm:px-12 sm:py-14">
        {/* Encabezado del documento */}
        <div className="border-b-2 border-sky-600 pb-6 text-center">
          <p className="text-2xl font-extrabold tracking-[0.2em] text-slate-900">IÓN MAX</p>
          <p className="mt-1 text-sm font-bold uppercase tracking-[0.25em] text-sky-700">Tienda Online</p>
          <h2 className="mt-4 text-xl font-bold text-slate-900">Términos y Políticas</h2>
          <p className="mt-1 text-xs text-slate-500">Última actualización: noviembre 2026</p>
        </div>

        {/* Resumen */}
        <p className="mt-8 text-[14px] leading-relaxed text-slate-700">
          IÓN MAX es un marketplace: conectamos compradores con tiendas independientes. Cada tienda gestiona sus productos, precios, envíos y atención. Lee estas políticas antes de comprar o vender.
        </p>

        {/* Índice */}
        <nav className="mt-8 rounded-lg border border-slate-200 bg-slate-50 p-5" aria-label="Índice de secciones">
          <p className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
            <FileText size={13} className="text-sky-700" />
            Índice
          </p>
          <ol className="grid gap-x-8 gap-y-1.5 sm:grid-cols-2">
            {SECCIONES_POLITICAS.map((seccion, i) => (
              <li key={seccion.titulo}>
                <a
                  href={`#seccion-${i + 1}`}
                  className="text-[13px] font-medium text-sky-700 underline decoration-sky-300 underline-offset-2 transition hover:text-sky-900 hover:decoration-sky-600"
                >
                  {seccion.titulo.replace(/^\d+\.\s*/, '')}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Secciones */}
        <div className="mt-10 space-y-10">
          {SECCIONES_POLITICAS.map((seccion, i) => (
            <section key={seccion.titulo} id={`seccion-${i + 1}`} className="scroll-mt-24">
              <h2 className="flex items-baseline gap-3 border-b border-slate-200 pb-2 text-[15px] font-bold text-slate-900">
                <span className="text-sky-700">{String(i + 1).padStart(2, '0')}</span>
                <span>{seccion.titulo.replace(/^\d+\.\s*/, '')}</span>
              </h2>
              <div className="mt-4 space-y-3">
                {seccion.texto.map((parrafo, j) => (
                  <p key={j} className="text-justify text-[13.5px] leading-relaxed text-slate-700">{parrafo}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Pie del documento */}
        <div className="mt-14 border-t border-slate-200 pt-6 text-center">
          <p className="text-xs font-semibold text-slate-900">IÓN MAX - ULTIMATE · Tienda Online</p>
          <p className="mt-1 text-[11px] text-slate-500">
            Documento informativo. Última actualización: noviembre 2026 · ionmaxultimate.com
          </p>
        </div>
      </main>
    </div>
  );
}
