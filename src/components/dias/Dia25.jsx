import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Sparkles } from 'lucide-react'
import C from '../../data/contenido'
import { marcarCarta25Abierta, obtenerCarta25Abierta } from '../../utils/storage'

const DESTELLOS = [
  { top: '6%', left: '10%', delay: 0, dur: 2.8, size: 12 },
  { top: '12%', right: '11%', delay: 0.7, dur: 3.1, size: 14 },
  { top: '44%', left: '4%', delay: 1.1, dur: 2.6, size: 10 },
  { top: '48%', right: '5%', delay: 0.4, dur: 3.4, size: 11 },
  { bottom: '10%', left: '12%', delay: 0.9, dur: 2.9, size: 13 },
  { bottom: '7%', right: '12%', delay: 1.4, dur: 2.7, size: 10 },
]

const COLORES_ORO = ['#e6c27a', '#f7df9c', '#fdf6ec', '#6e102c']

/**
 * 25 de Diciembre - Carta de Navidad
 * Carta con sello de lacre que se abre en dos partes animadas rodeada de destellos dorados.
 */
export default function Dia25() {
  const [abierta, setAbierta] = useState(() => obtenerCarta25Abierta())

  const abrirCarta = () => {
    if (abierta) return
    setAbierta(true)
    marcarCarta25Abierta()
    confetti({
      particleCount: 115,
      spread: 85,
      origin: { y: 0.5 },
      colors: COLORES_ORO,
      disableForReducedMotion: true,
    })
  }

  return (
    <div className="space-y-6 pb-8 relative">
      {/* Destellos dorados suaves alrededor */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {DESTELLOS.map((d, idx) => (
          <motion.svg
            key={idx}
            viewBox="0 0 24 24"
            style={{
              position: 'absolute',
              top: d.top,
              left: d.left,
              right: d.right,
              bottom: d.bottom,
              width: d.size,
              height: d.size,
            }}
            animate={{ opacity: [0.18, 0.85, 0.18], scale: [0.85, 1.18, 0.85] }}
            transition={{ duration: d.dur, delay: d.delay, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M12 2 L14.2 9.8 L22 12 L14.2 14.2 L12 22 L9.8 14.2 L2 12 L9.8 9.8 Z"
              fill="#f7df9c"
            />
          </motion.svg>
        ))}
      </div>

      <header className="text-center space-y-2 relative z-10">
        <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-champan/85">
          <Sparkles className="w-3.5 h-3.5" strokeWidth={1.6} />
          <span>{C.dia25.fecha}</span>
        </p>
        <h2 className="font-display text-3xl font-medium brillo-oro-texto">
          {C.dia25.titulo}
        </h2>
        <p className="text-sm text-marfil/75 leading-relaxed max-w-[300px] mx-auto">
          {C.dia25.subtitulo}
        </p>
      </header>

      {/* Carta que se abre en dos partes animadas */}
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {!abierta ? (
            <motion.button
              key="cerrada"
              type="button"
              onClick={abrirCarta}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="w-full text-center relative focus:outline-none cursor-pointer group"
              aria-label={C.dia25.instruccionSello}
            >
              <div className="relative rounded-3xl overflow-hidden border border-champan/40 shadow-[0_20px_50px_rgba(0,0,0,0.55)]">
                {/* Mitad superior */}
                <motion.div
                  whileTap={{ y: -3 }}
                  className="bg-gradient-to-b from-[#2f0a17] to-[#1d0811] px-6 pt-12 pb-10 border-b border-champan/40 relative"
                >
                  <div className="pointer-events-none absolute inset-3 bottom-0 rounded-t-2xl border border-b-0 border-champan/20" />
                  <p className="font-script text-3xl text-champanClaro">
                    25 de diciembre
                  </p>
                </motion.div>

                {/* Mitad inferior */}
                <motion.div
                  whileTap={{ y: 3 }}
                  className="bg-gradient-to-b from-[#180710] to-[#0f0b14] px-6 pt-10 pb-12 relative"
                >
                  <div className="pointer-events-none absolute inset-3 top-0 rounded-b-2xl border border-t-0 border-champan/20" />
                  <p className="text-xs uppercase tracking-[0.2em] text-champan/75">
                    {C.dia25.instruccionSello}
                  </p>
                </motion.div>

                {/* Sello de lacre dorado central uniendo ambas partes */}
                <motion.div
                  animate={{ scale: [1, 1.07, 1] }}
                  transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full flex items-center justify-center shadow-[0_0_28px_rgba(230,194,122,0.5)]"
                  style={{
                    background: 'radial-gradient(circle at 35% 30%, #fff4d1, #f7df9c 40%, #d4a149 85%, #9d7128)',
                  }}
                >
                  <div className="w-12 h-12 rounded-full border border-vino/35 flex items-center justify-center">
                    <span className="font-display text-xs font-semibold tracking-wider text-vino/90">
                      {C.monograma}
                    </span>
                  </div>
                </motion.div>
              </div>
            </motion.button>
          ) : (
            <motion.div
              key="abierta"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35 }}
              className="relative"
            >
              {/* Parte superior que se despliega hacia arriba */}
              <motion.div
                initial={{ y: 42, opacity: 0.6 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-t-3xl bg-gradient-to-b from-[#2f0a17] to-[#1b0913] border border-b-0 border-champan/40 px-6 py-4 text-center"
              >
                <p className="font-script text-3xl text-champanClaro">
                  {C.dia25.saludo}
                </p>
              </motion.div>

              {/* Contenido central de la carta */}
              <motion.article
                initial={{ scaleY: 0.75, opacity: 0 }}
                animate={{ scaleY: 1, opacity: 1 }}
                transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                style={{ originY: 0.5 }}
                className="bg-gradient-to-b from-[#170b14]/95 via-[#120b15]/95 to-[#0b0e18]/95 border-x border-champan/35 px-6 py-6 space-y-5"
              >
                <div className="space-y-4 text-[15px] leading-[1.82] text-marfil/90 font-light">
                  {C.dia25.parrafos.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                {/* Deseos de Navidad (opcional si existen en contenido.js) */}
                {Array.isArray(C.dia25.deseos) && C.dia25.deseos.length > 0 && (
                  <div className="tarjeta-cristal rounded-2xl p-4 space-y-3">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-champanClaro/90 text-center">
                      {C.dia25.deseosTitulo}
                    </p>
                    <ul className="space-y-2.5">
                      {C.dia25.deseos.map((deseo, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-marfil/85 leading-relaxed">
                          <Sparkles className="w-3.5 h-3.5 text-champanClaro shrink-0 mt-1" strokeWidth={1.6} />
                          <span>{deseo}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.article>

              {/* Parte inferior que se despliega hacia abajo */}
              <motion.div
                initial={{ y: -42, opacity: 0.6 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-b-3xl bg-gradient-to-b from-[#140811] to-[#1e0812] border border-t border-champan/40 px-6 py-5 text-center"
              >
                <p className="text-xs text-marfil/65">{C.dia25.despedida}</p>
                <p className="font-script text-3xl text-champanClaro mt-0.5">
                  {C.dia25.firma}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
