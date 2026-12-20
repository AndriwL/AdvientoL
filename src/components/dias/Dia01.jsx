import { useEffect } from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Bookmark, Compass, Heart, Infinity as InfinityIcon, Sparkles, Wine } from 'lucide-react'
import C from '../../data/contenido'

const ICONOS_HITOS = {
  sparkles: Sparkles,
  wine: Wine,
  heart: Heart,
  compass: Compass,
  infinity: InfinityIcon,
}

const COLORES_ORO = ['#e6c27a', '#f7df9c', '#fdf6ec', '#6e102c']

/**
 * 1 de Enero - Gran Final: Nuestro Aniversario
 * Lluvia de confeti dorado, línea de tiempo vertical animada,
 * carta final de aniversario y postal conmemorativa dorada para captura de pantalla.
 */
export default function Dia01() {
  useEffect(() => {
    const t1 = setTimeout(() => {
      confetti({
        particleCount: 90,
        angle: 60,
        spread: 68,
        origin: { x: 0.1, y: 0.55 },
        colors: COLORES_ORO,
        disableForReducedMotion: true,
      })
      confetti({
        particleCount: 90,
        angle: 120,
        spread: 68,
        origin: { x: 0.9, y: 0.55 },
        colors: COLORES_ORO,
        disableForReducedMotion: true,
      })
    }, 180)

    const t2 = setTimeout(() => {
      confetti({
        particleCount: 110,
        spread: 95,
        origin: { y: 0.35 },
        colors: COLORES_ORO,
        disableForReducedMotion: true,
      })
    }, 650)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  return (
    <div className="space-y-8 pb-10">
      {/* Encabezado de Gran Final */}
      <header className="text-center space-y-2.5">
        <div className="inline-flex items-center gap-2 rounded-full border border-champan/40 bg-champan/10 px-3.5 py-1 text-[11px] uppercase tracking-[0.22em] text-champanClaro">
          <Sparkles className="w-3 h-3" strokeWidth={1.6} />
          <span>{C.dia01.fecha}</span>
        </div>

        <p className="font-script text-[2.5rem] leading-tight text-champanClaro pt-1">
          {C.dia01.badge}
        </p>

        <h2 className="font-display text-[1.9rem] leading-tight font-medium brillo-oro-texto">
          {C.dia01.titulo}
        </h2>

        <p className="text-sm text-marfil/75 leading-relaxed max-w-[310px] mx-auto">
          {C.dia01.subtitulo}
        </p>
      </header>

      {/* Línea de tiempo vertical animada */}
      <section className="tarjeta-cristal rounded-3xl px-5 py-7">
        <h3 className="text-center text-[11px] uppercase tracking-[0.22em] text-champan/85 mb-6">
          {C.dia01.tituloLinea}
        </h3>

        <div className="relative pl-9 space-y-6">
          {/* Línea vertical dorada */}
          <div
            aria-hidden="true"
            className="absolute left-[15px] top-2 bottom-2 w-[1.5px] bg-gradient-to-b from-champanClaro via-champan/55 to-champan/15"
          />

          {C.dia01.linea.map((hito, idx) => {
            const Icono = ICONOS_HITOS[hito.icono] || Sparkles
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.15 + idx * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Nodo circular con icono fino de Lucide */}
                <span className="absolute -left-9 top-0.5 w-8 h-8 rounded-full bg-gradient-to-b from-[#2b0a16] to-medianoche border border-champan/60 flex items-center justify-center shadow-[0_0_16px_rgba(230,194,122,0.25)]">
                  <Icono className="w-3.5 h-3.5 text-champanClaro" strokeWidth={1.7} />
                </span>

                <p className="text-[11px] uppercase tracking-[0.18em] text-champan/85">
                  {hito.fecha}
                </p>
                <h4 className="font-display text-lg text-marfil font-medium mt-0.5">
                  {hito.titulo}
                </h4>
                <p className="text-sm text-marfil/75 leading-relaxed font-light mt-1">
                  {hito.recuerdo}
                </p>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* Carta Final de Aniversario */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.35 }}
        className="rounded-3xl p-[1px] bg-gradient-to-b from-champan/55 via-champan/25 to-champan/45 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
      >
        <div className="relative rounded-[23px] bg-gradient-to-b from-[#190b15]/95 via-[#120b15]/95 to-[#0b0e18]/95 px-6 py-8 space-y-5">
          <div className="pointer-events-none absolute inset-3 rounded-2xl border border-champan/18" />

          <div className="relative text-center space-y-1">
            <p className="text-[10px] uppercase tracking-[0.24em] text-champan/80">
              {C.dia01.cartaTitulo}
            </p>
            <p className="font-script text-[2.2rem] leading-tight text-champanClaro">
              {C.dia01.saludo}
            </p>
          </div>

          <div className="relative space-y-4 text-[15px] leading-[1.85] text-marfil/92 font-light">
            {C.dia01.parrafos.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="relative pt-4 border-t border-champan/15 text-right">
            <p className="text-xs text-marfil/60">{C.dia01.despedida}</p>
            <p className="font-script text-3xl text-champanClaro mt-0.5">
              {C.dia01.firma}
            </p>
          </div>
        </div>
      </motion.section>

      {/* Postal Conmemorativa Dorada optimizada para captura de pantalla */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.5 }}
        className="space-y-3"
      >
        <div className="flex items-center justify-center gap-1.5 text-[11px] text-champan/75 tracking-wide">
          <Bookmark className="w-3.5 h-3.5" strokeWidth={1.6} />
          <span>{C.dia01.postal.sugerenciaCaptura}</span>
        </div>

        <div className="rounded-3xl p-[1.5px] bg-gradient-to-br from-[#fff3cf] via-[#e6c27a] to-[#9b6d24] shadow-[0_20px_55px_rgba(230,194,122,0.18)]">
          <div className="relative rounded-[22px] bg-gradient-to-br from-[#270813] via-[#130914] to-[#090d16] px-6 py-9 text-center overflow-hidden">
            {/* Marco interior dorado fino */}
            <div className="pointer-events-none absolute inset-3 rounded-2xl border border-champan/45" />
            <div className="pointer-events-none absolute inset-4 rounded-xl border border-champan/15" />

            {/* Filigranas SVG en esquinas */}
            <svg
              viewBox="0 0 24 24"
              className="pointer-events-none absolute top-4 left-4 w-5 h-5 text-champan/70"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            >
              <path d="M2 14 V4 C2 2.9 2.9 2 4 2 H14" />
            </svg>
            <svg
              viewBox="0 0 24 24"
              className="pointer-events-none absolute top-4 right-4 w-5 h-5 text-champan/70"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            >
              <path d="M10 2 H20 C21.1 2 22 2.9 22 4 V14" />
            </svg>
            <svg
              viewBox="0 0 24 24"
              className="pointer-events-none absolute bottom-4 left-4 w-5 h-5 text-champan/70"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            >
              <path d="M2 10 V20 C2 21.1 2.9 22 4 22 H14" />
            </svg>
            <svg
              viewBox="0 0 24 24"
              className="pointer-events-none absolute bottom-4 right-4 w-5 h-5 text-champan/70"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            >
              <path d="M10 22 H20 C21.1 22 22 21.1 22 20 V10" />
            </svg>

            <div className="relative z-10 space-y-4">
              {/* Monograma L & P en el centro superior */}
              <div className="mx-auto w-14 h-14 rounded-full border border-champan/55 bg-champan/10 flex items-center justify-center shadow-[0_0_24px_rgba(230,194,122,0.22)]">
                <span className="font-display text-sm font-semibold tracking-widest text-champanClaro">
                  {C.dia01.postal.monograma}
                </span>
              </div>

              <h3 className="font-script text-[2.45rem] leading-tight text-champanClaro">
                {C.dia01.postal.titulo}
              </h3>

              <div className="flex items-center justify-center gap-3">
                <span className="h-px w-7 bg-champan/45" />
                <span className="font-display text-xs tracking-[0.18em] uppercase text-marfil/90">
                  {C.dia01.postal.fecha}
                </span>
                <span className="h-px w-7 bg-champan/45" />
              </div>

              <p className="font-display italic text-sm leading-relaxed text-marfil/88 max-w-[270px] mx-auto pt-1">
                {C.dia01.postal.frase}
              </p>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  )
}
