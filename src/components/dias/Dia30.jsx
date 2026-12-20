import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import C from '../../data/contenido'

const ESTRELLAS_FUGACES = [
  { top: '8%', left: '68%', delay: 0.4, dur: 2.6, repeatDelay: 4.2 },
  { top: '22%', left: '84%', delay: 2.2, dur: 2.4, repeatDelay: 5.1 },
  { top: '42%', left: '76%', delay: 4.1, dur: 2.8, repeatDelay: 4.8 },
]

/**
 * 30 de Diciembre - Carta de gratitud
 * Carta de despedida del año con estrellas fugaces suaves y pista sutil de lo que viene.
 */
export default function Dia30() {
  return (
    <div className="space-y-6 pb-8 relative overflow-hidden">
      {/* Fondo animado con estrellas fugaces suaves */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {ESTRELLAS_FUGACES.map((estrella, idx) => (
          <motion.div
            key={idx}
            style={{
              position: 'absolute',
              top: estrella.top,
              left: estrella.left,
              rotate: '-32deg',
            }}
            initial={{ x: 0, y: 0, opacity: 0, scaleX: 0.4 }}
            animate={{
              x: [-10, -210],
              y: [0, 125],
              opacity: [0, 0.85, 0],
              scaleX: [0.4, 1.15, 0.6],
            }}
            transition={{
              duration: estrella.dur,
              delay: estrella.delay,
              repeat: Infinity,
              repeatDelay: estrella.repeatDelay,
              ease: 'easeOut',
            }}
            className="flex items-center"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-champanClaro shadow-[0_0_10px_#f7df9c]" />
            <span className="w-20 h-[1.5px] bg-gradient-to-r from-champanClaro/85 via-champan/35 to-transparent" />
          </motion.div>
        ))}
      </div>

      <header className="text-center space-y-2 relative z-10">
        <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-champan/85">
          <Sparkles className="w-3.5 h-3.5" strokeWidth={1.6} />
          <span>{C.dia30.fecha}</span>
        </p>
        <h2 className="font-display text-3xl font-medium brillo-oro-texto">
          {C.dia30.titulo}
        </h2>
        <p className="text-sm text-marfil/75 leading-relaxed max-w-[310px] mx-auto">
          {C.dia30.subtitulo}
        </p>
      </header>

      {/* Carta de gratitud */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 rounded-3xl p-[1px] bg-gradient-to-b from-champan/45 via-champan/20 to-champan/35 shadow-[0_18px_48px_rgba(0,0,0,0.45)]"
      >
        <div className="relative rounded-[23px] bg-gradient-to-b from-[#170b14]/92 via-[#120b15]/92 to-[#0b0e18]/92 px-6 py-7 space-y-5">
          <div className="pointer-events-none absolute inset-3 rounded-2xl border border-champan/15" />

          <p className="relative font-script text-[2.1rem] leading-tight text-champanClaro">
            {C.dia30.saludo}
          </p>

          <div className="relative space-y-4 text-[15px] leading-[1.82] text-marfil/90 font-light">
            {C.dia30.parrafos.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {/* Pista sutil de que lo mejor aún está por venir */}
          <div className="relative tarjeta-cristal rounded-2xl px-4 py-4 text-center">
            <p className="font-display italic text-[15px] leading-relaxed text-champanClaro/95">
              “{C.dia30.pistaFinal}”
            </p>
          </div>

          <div className="relative pt-2 text-right">
            <p className="text-xs text-marfil/60">{C.dia30.despedida}</p>
            <p className="font-script text-3xl text-champanClaro mt-0.5">
              {C.dia30.firma}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
