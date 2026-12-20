import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BookOpen, Check, Feather, X } from 'lucide-react'
import C from '../data/contenido'

/**
 * Carta principal de cumpleaños en estética pergamino oscuro con borde dorado fino.
 * Incluye revelación suave tras apagar las velas y modo de lectura tranquila ("Leer sin apuro").
 */
export default function CartaCumpleanos({ desbloqueada, yaLeida, onMarcarLeida }) {
  const [modoLectura, setModoLectura] = useState(false)

  if (!desbloqueada) return null

  const abrirLecturaTranquila = () => {
    setModoLectura(true)
    if (!yaLeida) {
      onMarcarLeida()
    }
  }

  return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-3xl p-[1px] bg-gradient-to-b from-champan/45 via-champan/20 to-champan/35 shadow-[0_18px_48px_rgba(0,0,0,0.45)]"
      >
        {/* Pergamino oscuro */}
        <div className="relative rounded-[23px] bg-gradient-to-b from-[#170b14]/95 via-[#120b15]/95 to-[#0b0e18]/95 px-6 py-8 overflow-hidden">
          {/* Doble marco dorado interior */}
          <div className="pointer-events-none absolute inset-3 rounded-2xl border border-champan/15" />

          {/* Ornamento superior */}
          <div className="relative flex items-center justify-between mb-6">
            <div className="inline-flex items-center gap-2 text-champan/85">
              <Feather className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span className="text-[11px] uppercase tracking-[0.22em]">
                {C.cartaCumple.encabezado}
              </span>
            </div>

            {yaLeida && (
              <span className="inline-flex items-center gap-1 text-[11px] text-champanClaro/85 bg-champan/10 border border-champan/25 rounded-full px-2.5 py-0.5">
                <Check className="w-3 h-3" strokeWidth={2} />
                {C.cumple.etiquetaLeida}
              </span>
            )}
          </div>

          {/* Saludo manuscrito */}
          <p className="relative font-script text-[2.15rem] leading-tight text-champanClaro mb-4">
            {C.cartaCumple.saludo}
          </p>

          {/* Cuerpo de la carta */}
          <div className="relative space-y-4 text-[15px] leading-[1.82] text-marfil/90 font-light">
            {C.cartaCumple.parrafos.map((parrafo, idx) => (
              <p key={idx}>{parrafo}</p>
            ))}
          </div>

          {/* Firma */}
          <div className="relative mt-7 pt-5 border-t border-champan/15 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs text-marfil/60 tracking-wide">{C.cartaCumple.despedida}</p>
              <p className="font-script text-3xl text-champanClaro mt-0.5">{C.cartaCumple.firma}</p>
            </div>

            <button
              type="button"
              onClick={abrirLecturaTranquila}
              className="inline-flex items-center gap-2 rounded-full border border-champan/45 bg-champan/10 hover:bg-champan/20 active:scale-[0.98] transition px-4 py-2 text-xs font-medium tracking-wide text-champanClaro"
            >
              <BookOpen className="w-3.5 h-3.5" strokeWidth={1.6} />
              <span>{C.cumple.botonLeerCarta}</span>
            </button>
          </div>
        </div>
      </motion.section>

      {/* Modal de lectura tranquila sin distracciones */}
      <AnimatePresence>
        {modoLectura && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-medianoche/90 backdrop-blur-lg p-4"
          >
            <motion.article
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[410px] max-h-[86dvh] overflow-y-auto scrollbar-oculta rounded-3xl border border-champan/35 bg-gradient-to-b from-[#1a0c16] via-[#120b15] to-[#0a0d16] px-7 py-9 shadow-[0_24px_70px_rgba(0,0,0,0.75)]"
            >
              <button
                type="button"
                onClick={() => setModoLectura(false)}
                aria-label="Cerrar lectura"
                className="sticky top-0 float-right -mr-2 -mt-2 w-9 h-9 rounded-full bg-white/[0.06] border border-champan/30 flex items-center justify-center text-champanClaro hover:bg-white/[0.12] transition"
              >
                <X className="w-4 h-4" strokeWidth={1.7} />
              </button>

              <p className="text-[11px] uppercase tracking-[0.24em] text-champan/75 mb-5">
                {C.cartaCumple.encabezado}
              </p>

              <p className="font-script text-4xl text-champanClaro mb-6">
                {C.cartaCumple.saludo}
              </p>

              <div className="space-y-5 text-[16px] leading-[1.95] text-marfil/95 font-light">
                {C.cartaCumple.parrafos.map((parrafo, idx) => (
                  <p key={idx}>{parrafo}</p>
                ))}
              </div>

              <div className="mt-9 pt-6 border-t border-champan/20 text-right">
                <p className="text-xs text-marfil/60">{C.cartaCumple.despedida}</p>
                <p className="font-script text-4xl text-champanClaro mt-1">{C.cartaCumple.firma}</p>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
