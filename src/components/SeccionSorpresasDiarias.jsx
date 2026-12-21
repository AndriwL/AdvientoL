import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight, Sparkles, X } from 'lucide-react'
import C from '../data/contenido'
import { obtenerDiasDesbloqueados } from '../utils/fechas'
import Dia23 from './dias/Dia23'
import Dia24 from './dias/Dia24'
import Dia25 from './dias/Dia25'
import Dia26 from './dias/Dia26'
import Dia27 from './dias/Dia27'
import Dia28 from './dias/Dia28'
import Dia29 from './dias/Dia29'
import Dia30 from './dias/Dia30'
import Dia31 from './dias/Dia31'
import Dia01 from './dias/Dia01'

const COMPONENTES_DIA = {
  1: Dia23,
  2: Dia24,
  3: Dia25,
  4: Dia26,
  5: Dia27,
  6: Dia28,
  7: Dia29,
  8: Dia30,
  9: Dia31,
  10: Dia01,
}

/**
 * Icono SVG de sobre sellado (cerrado o con sello abierto) en oro champán.
 */
function IconoSobre({ abierto }) {
  return (
    <svg viewBox="0 0 48 38" className="w-11 h-9 shrink-0 overflow-visible">
      <defs>
        <linearGradient id="miniSobreOro" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f7df9c" />
          <stop offset="60%" stopColor="#e6c27a" />
          <stop offset="100%" stopColor="#b5873b" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="6"
        width="44"
        height="30"
        rx="5"
        fill={abierto ? '#180912' : '#2a0916'}
        stroke="url(#miniSobreOro)"
        strokeWidth="1.3"
      />
      {abierto ? (
        <>
          <path
            d="M3 8 L24 -1 L45 8"
            fill="#240813"
            stroke="url(#miniSobreOro)"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M3 8 L24 21 L45 8"
            fill="none"
            stroke="#e6c27a"
            strokeOpacity="0.45"
            strokeWidth="1.1"
          />
          <circle cx="24" cy="1" r="6" fill="url(#miniSobreOro)" />
          <text
            x="24"
            y="2.6"
            textAnchor="middle"
            fill="#260711"
            fillOpacity="0.9"
            fontFamily='"Playfair Display", Georgia, serif'
            fontSize="4.2"
            fontWeight="600"
          >
            L&amp;P
          </text>
        </>
      ) : (
        <>
          <path
            d="M3 8 L24 23 L45 8"
            fill="none"
            stroke="url(#miniSobreOro)"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="21" r="7.2" fill="url(#miniSobreOro)" />
          <circle cx="24" cy="21" r="5.3" fill="none" stroke="#260711" strokeOpacity="0.35" strokeWidth="0.6" />
          <text
            x="24"
            y="22.8"
            textAnchor="middle"
            fill="#260711"
            fillOpacity="0.92"
            fontFamily='"Playfair Display", Georgia, serif'
            fontSize="4.6"
            fontWeight="600"
          >
            L&amp;P
          </text>
        </>
      )}
    </svg>
  )
}

/**
 * Lista vertical de Sobres Sellados para los días ya desbloqueados (23 Dic al 1 Ene).
 * Nunca muestra días futuros ni indica cuántos faltan.
 */
export default function SeccionSorpresasDiarias({
  fechaActual,
  diasLeidos = [],
  onMarcarLeido,
  onCambioDiaAbierto,
}) {
  const [diaAbierto, setDiaAbierto] = useState(null)

  const diasDisponibles = obtenerDiasDesbloqueados(fechaActual).filter((dia) => dia.index >= 1)

  useEffect(() => {
    if (!diaAbierto) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [diaAbierto])

  useEffect(() => {
    onCambioDiaAbierto?.(diaAbierto ? diaAbierto.index : null)
  }, [diaAbierto, onCambioDiaAbierto])

  useEffect(() => {
    if (!diaAbierto) return
    const sigueDisponible = diasDisponibles.some((d) => d.index === diaAbierto.index)
    if (!sigueDisponible) setDiaAbierto(null)
  }, [diasDisponibles, diaAbierto])

  if (diasDisponibles.length === 0) {
    return null
  }

  const abrirSobreDia = (dia) => {
    onMarcarLeido(dia.index)
    setDiaAbierto(dia)
  }

  const ComponenteActivo = diaAbierto ? COMPONENTES_DIA[diaAbierto.index] : null

  return (
    <>
      <section aria-label={C.sorpresas.tituloSeccion} className="space-y-4">
        <div className="flex items-center justify-center gap-3 pt-2">
          <span className="h-px w-9 bg-gradient-to-r from-transparent to-champan/45" />
          <span className="text-[11px] uppercase tracking-[0.22em] text-champan/85">
            {C.sorpresas.tituloSeccion}
          </span>
          <span className="h-px w-9 bg-gradient-to-l from-transparent to-champan/45" />
        </div>

        <div className="space-y-3.5">
          {diasDisponibles.map((dia, idx) => {
            const yaAbierto = diasLeidos.includes(dia.index)
            const tituloDia = C.sorpresas.titulosPorDia[dia.index] || dia.etiquetaLarga

            return (
              <motion.button
                key={dia.index}
                type="button"
                onClick={() => abrirSobreDia(dia)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                whileTap={{ scale: 0.985 }}
                className={`w-full text-left rounded-3xl px-5 py-4 relative overflow-hidden transition flex items-center gap-4 ${
                  yaAbierto
                    ? 'tarjeta-cristal hover:border-champan/40'
                    : 'bg-white/[0.06] backdrop-blur-md border border-champan/55 shadow-[0_0_28px_rgba(230,194,122,0.18)]'
                }`}
              >
                {!yaAbierto && (
                  <motion.div
                    aria-hidden="true"
                    animate={{ opacity: [0.2, 0.45, 0.2] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute -right-8 -top-8 w-36 h-36 rounded-full blur-2xl"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(247,223,156,0.38) 0%, rgba(230,194,122,0) 70%)',
                    }}
                  />
                )}

                <IconoSobre abierto={yaAbierto} />

                <div className="min-w-0 flex-1 relative z-10">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-champan/85">
                      {dia.etiquetaLarga}
                    </span>
                    {!yaAbierto && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-champan/15 border border-champan/40 px-2 py-0.5 text-[10px] font-medium text-champanClaro">
                        <Sparkles className="w-2.5 h-2.5" strokeWidth={1.8} />
                        {C.sorpresas.etiquetaNuevo}
                      </span>
                    )}
                  </div>

                  <p className="font-display text-lg text-marfil font-medium truncate mt-0.5">
                    {tituloDia}
                  </p>

                  {yaAbierto && (
                    <p className="text-[11px] text-champan/70 mt-0.5">
                      {C.sorpresas.etiquetaAbierto}
                    </p>
                  )}
                </div>

                <ChevronRight
                  className={`w-4 h-4 shrink-0 relative z-10 ${
                    yaAbierto ? 'text-champan/55' : 'text-champanClaro'
                  }`}
                  strokeWidth={1.7}
                />
              </motion.button>
            )
          })}
        </div>
      </section>

      {/* Modal a pantalla completa */}
      <AnimatePresence>
        {diaAbierto && ComponenteActivo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-medianoche/92 backdrop-blur-xl flex justify-center overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[430px] min-h-[100dvh] px-5 pt-5 pb-12 bg-gradient-to-b from-medianoche via-[#150813] to-vino"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="text-[11px] uppercase tracking-[0.22em] text-champan/70">
                  {diaAbierto.etiquetaCorta}
                </span>
                <button
                  type="button"
                  onClick={() => setDiaAbierto(null)}
                  aria-label="Cerrar carta"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-champan/30 px-3 py-1.5 text-xs text-champanClaro hover:bg-white/[0.12] active:scale-95 transition"
                >
                  <span>Cerrar</span>
                  <X className="w-3.5 h-3.5" strokeWidth={1.8} />
                </button>
              </div>

              <ComponenteActivo fechaActual={fechaActual} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
