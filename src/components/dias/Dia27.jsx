import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'
import C from '../../data/contenido'
import { guardarLatidos27Revelados, obtenerLatidos27Revelados } from '../../utils/storage'

/**
 * 27 de Diciembre - Carta por latidos
 * Carta íntima que se revela párrafo a párrafo al tocar un corazón luminoso.
 */
export default function Dia27() {
  const total = C.dia27.parrafos.length
  const [revelados, setRevelados] = useState(() =>
    Math.min(total, obtenerLatidos27Revelados())
  )

  const completos = revelados >= total

  const revelarSiguiente = () => {
    if (completos) return
    const nuevo = Math.min(total, revelados + 1)
    setRevelados(nuevo)
    guardarLatidos27Revelados(nuevo)
  }

  return (
    <div className="space-y-6 pb-8">
      <header className="text-center space-y-2">
        <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-champan/85">
          <Sparkles className="w-3.5 h-3.5" strokeWidth={1.6} />
          <span>{C.dia27.fecha}</span>
        </p>
        <h2 className="font-display text-3xl font-medium brillo-oro-texto">
          {C.dia27.titulo}
        </h2>
        <p className="text-sm text-marfil/75 leading-relaxed max-w-[300px] mx-auto">
          {C.dia27.subtitulo}
        </p>
      </header>

      {/* Carta progresiva en pergamino oscuro */}
      <div className="rounded-3xl p-[1px] bg-gradient-to-b from-champan/45 via-champan/20 to-champan/35 shadow-[0_18px_48px_rgba(0,0,0,0.45)]">
        <div className="relative rounded-[23px] bg-gradient-to-b from-[#170b14]/95 via-[#120b15]/95 to-[#0b0e18]/95 px-6 py-7 overflow-hidden">
          <div className="pointer-events-none absolute inset-3 rounded-2xl border border-champan/15" />

          <h3 className="relative font-script text-[2.2rem] leading-tight text-champanClaro mb-5">
            {C.dia27.tituloCarta}
          </h3>

          <div className="relative space-y-5">
            {C.dia27.parrafos.slice(0, revelados).map((parrafo, idx) => (
              <motion.div
                key={idx}
                initial={idx === 0 ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Halo cálido al aparecer un nuevo latido */}
                {idx > 0 && idx === revelados - 1 && (
                  <motion.div
                    initial={{ opacity: 0.55 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 1.4 }}
                    className="pointer-events-none absolute -inset-2 rounded-xl bg-champan/10 blur-md"
                  />
                )}
                <p className="relative text-[15px] leading-[1.85] text-marfil/90 font-light">
                  {parrafo}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Botón con corazón brillante o firma final */}
          <div className="relative mt-7 pt-5 border-t border-champan/15">
            <AnimatePresence mode="wait">
              {!completos ? (
                <motion.div
                  key="boton-latido"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center gap-3"
                >
                  <motion.button
                    type="button"
                    onClick={revelarSiguiente}
                    whileTap={{ scale: 0.96 }}
                    className="inline-flex items-center gap-2.5 rounded-full border border-champan/50 bg-champan/12 hover:bg-champan/20 px-6 py-2.5 text-sm font-medium text-champanClaro shadow-[0_0_24px_rgba(230,194,122,0.2)] transition"
                  >
                    <motion.span
                      animate={{ scale: [1, 1.24, 1, 1.16, 1] }}
                      transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
                      className="inline-flex"
                    >
                      <Heart className="w-4 h-4 fill-champanClaro text-champanClaro" strokeWidth={1.6} />
                    </motion.span>
                    <span>{C.dia27.botonSeguir}</span>
                  </motion.button>

                  {/* Progreso sutil de latidos */}
                  <div className="flex items-center gap-1.5">
                    {C.dia27.parrafos.map((_, idx) => (
                      <span
                        key={idx}
                        className={`h-1.5 rounded-full transition-all duration-500 ${
                          idx < revelados
                            ? 'w-4 bg-champanClaro shadow-[0_0_8px_rgba(247,223,156,0.6)]'
                            : 'w-1.5 bg-champan/25'
                        }`}
                      />
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="firma"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  className="text-right"
                >
                  <p className="text-xs text-marfil/60">{C.dia27.despedida}</p>
                  <p className="font-script text-3xl text-champanClaro mt-0.5">
                    {C.dia27.firma}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
