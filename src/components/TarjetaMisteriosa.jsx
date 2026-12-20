import { motion } from 'framer-motion'
import { Heart, Lock, Sparkles } from 'lucide-react'
import C from '../data/contenido'
import { calcularFaltante, esUltimoDia, obtenerProximoDesbloqueo } from '../utils/fechas'

function formatearDosDigitos(valor) {
  return String(valor).padStart(2, '0')
}

/**
 * Pie de página dinámico:
 * - Del 22 al 31 de diciembre: muestra la tarjeta misteriosa con candado dorado
 *   y cuenta regresiva en vivo hacia las 00:00 del día siguiente.
 * - Desde el 1 de enero en adelante: oculta definitivamente la tarjeta misteriosa
 *   y la reemplaza por el mensaje permanente de aniversario.
 */
export default function TarjetaMisteriosa({ fechaActual }) {
  if (esUltimoDia(fechaActual)) {
    return (
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-3xl p-[1px] bg-gradient-to-b from-champan/50 via-champan/20 to-champan/40 shadow-[0_16px_45px_rgba(0,0,0,0.45)]"
      >
        <div className="relative rounded-[23px] bg-gradient-to-b from-[#1a0b15]/95 via-[#130a14]/95 to-[#0a0d16]/95 px-6 py-8 text-center overflow-hidden">
          <div className="pointer-events-none absolute inset-3 rounded-2xl border border-champan/15" />

          <div className="relative mx-auto w-11 h-11 rounded-full border border-champan/45 bg-champan/10 flex items-center justify-center shadow-[0_0_24px_rgba(230,194,122,0.22)] mb-4">
            <Heart className="w-5 h-5 fill-champanClaro text-champanClaro" strokeWidth={1.6} />
          </div>

          <div className="relative inline-flex items-center gap-1.5 text-champan/75 mb-2">
            <Sparkles className="w-3.5 h-3.5" strokeWidth={1.6} />
            <span className="text-[10px] uppercase tracking-[0.24em]">
              {C.monograma} · Para siempre
            </span>
            <Sparkles className="w-3.5 h-3.5" strokeWidth={1.6} />
          </div>

          <p className="relative font-display italic text-lg leading-relaxed text-champanClaro/95 max-w-[300px] mx-auto">
            {C.cierreFinal.mensaje}
          </p>
        </div>
      </motion.section>
    )
  }

  const proximoDesbloqueo = obtenerProximoDesbloqueo(fechaActual)
  if (!proximoDesbloqueo) {
    return null
  }

  const { dias, horas, minutos, segundos } = calcularFaltante(proximoDesbloqueo, fechaActual)

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="tarjeta-cristal rounded-3xl px-6 py-7 text-center relative overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -bottom-12 left-1/2 -translate-x-1/2 w-56 h-36 rounded-full blur-3xl opacity-35"
        style={{
          background: 'radial-gradient(circle, rgba(230,194,122,0.28) 0%, rgba(9,13,22,0) 70%)',
        }}
      />

      <div className="mx-auto w-12 h-12 rounded-full border border-champan/40 bg-champan/10 flex items-center justify-center shadow-[0_0_24px_rgba(230,194,122,0.22)] mb-4">
        <Lock className="w-5 h-5 text-champanClaro" strokeWidth={1.6} />
      </div>

      <h3 className="font-display text-xl text-champanClaro font-medium">
        {C.misterio.titulo}
      </h3>
      <p className="mt-1.5 text-sm text-marfil/75 leading-relaxed max-w-[280px] mx-auto">
        {C.misterio.mensaje}
      </p>

      <div className="mt-5 pt-4 border-t border-champan/15">
        <p className="text-[11px] uppercase tracking-[0.22em] text-champan/70 mb-2">
          {C.misterio.etiquetaContador}
        </p>

        <div className="inline-flex items-baseline justify-center gap-2 font-display text-2xl text-marfil tabular-nums tracking-wider">
          {dias > 0 && (
            <>
              <span className="text-champanClaro">{dias}d</span>
              <span className="text-champan/45 text-lg">:</span>
            </>
          )}
          <span className="text-champanClaro">{formatearDosDigitos(horas)}h</span>
          <span className="text-champan/45 text-lg">:</span>
          <span className="text-champanClaro">{formatearDosDigitos(minutos)}m</span>
          <span className="text-champan/45 text-lg">:</span>
          <span className="text-champanClaro">{formatearDosDigitos(segundos)}s</span>
        </div>
      </div>
    </motion.section>
  )
}
