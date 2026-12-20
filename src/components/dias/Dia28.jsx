import { motion } from 'framer-motion'
import { Disc3, Music, Sparkles } from 'lucide-react'
import C from '../../data/contenido'

/**
 * 28 de Diciembre - Nuestra canción
 * Vinilo minimalista negro y dorado girando suavemente con ondas de luz
 * y carta explicando por qué esa melodía me recuerda a ella.
 */
export default function Dia28() {
  return (
    <div className="space-y-6 pb-8">
      <header className="text-center space-y-2">
        <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-champan/85">
          <Sparkles className="w-3.5 h-3.5" strokeWidth={1.6} />
          <span>{C.dia28.fecha}</span>
        </p>
        <h2 className="font-display text-3xl font-medium brillo-oro-texto">
          {C.dia28.titulo}
        </h2>
        <p className="text-sm text-marfil/75 leading-relaxed max-w-[305px] mx-auto">
          {C.dia28.subtitulo}
        </p>
      </header>

      {/* Vinilo girando con ondas sutiles de luz */}
      <div className="tarjeta-cristal rounded-3xl px-6 pt-8 pb-7 text-center relative overflow-hidden">
        <div className="relative mx-auto w-48 h-48 flex items-center justify-center">
          {/* Ondas circulares suaves de luz */}
          {[0, 1].map((idx) => (
            <motion.div
              key={idx}
              className="pointer-events-none absolute inset-0 rounded-full border border-champan/35"
              animate={{ scale: [0.95, 1.26], opacity: [0.45, 0] }}
              transition={{
                duration: 3.2,
                delay: idx * 1.6,
                repeat: Infinity,
                ease: 'easeOut',
              }}
            />
          ))}

          {/* Disco de vinilo giratorio */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
            className="w-44 h-44 rounded-full shadow-[0_14px_38px_rgba(0,0,0,0.75)]"
          >
            <svg viewBox="0 0 200 200" className="w-full h-full">
              <defs>
                <radialGradient id="viniloNegro" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#1b1c22" />
                  <stop offset="70%" stopColor="#0b0c10" />
                  <stop offset="100%" stopColor="#05060a" />
                </radialGradient>
                <linearGradient id="etiquetaOro" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#fff3cf" />
                  <stop offset="45%" stopColor="#e6c27a" />
                  <stop offset="100%" stopColor="#9f7228" />
                </linearGradient>
                <linearGradient id="brilloVinilo" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#fdf6ec" stopOpacity="0.14" />
                  <stop offset="50%" stopColor="#fdf6ec" stopOpacity="0" />
                  <stop offset="100%" stopColor="#f7df9c" stopOpacity="0.12" />
                </linearGradient>
              </defs>

              <circle
                cx="100"
                cy="100"
                r="96"
                fill="url(#viniloNegro)"
                stroke="#e6c27a"
                strokeOpacity="0.35"
                strokeWidth="1.2"
              />
              {/* Surcos concéntricos */}
              {[86, 78, 70, 62, 54, 46].map((r) => (
                <circle
                  key={r}
                  cx="100"
                  cy="100"
                  r={r}
                  fill="none"
                  stroke="#e6c27a"
                  strokeOpacity="0.12"
                  strokeWidth="0.7"
                />
              ))}
              {/* Reflejo diagonal del vinilo */}
              <circle cx="100" cy="100" r="92" fill="url(#brilloVinilo)" />

              {/* Etiqueta central en oro champán */}
              <circle cx="100" cy="100" r="32" fill="url(#etiquetaOro)" />
              <circle cx="100" cy="100" r="27" fill="none" stroke="#260711" strokeOpacity="0.28" strokeWidth="0.8" />
              {/* Corazón minimalista en la etiqueta */}
              <path
                d="M100 90 C94 85 94 79.5 97.2 79.5 C98.9 79.5 99.8 80.8 100 81.8 C100.2 80.8 101.1 79.5 102.8 79.5 C106 79.5 106 85 100 90 Z"
                fill="#260711"
                fillOpacity="0.78"
              />
              {/* Eje central */}
              <circle cx="100" cy="100" r="5" fill="#090d16" stroke="#260711" strokeWidth="1" />
            </svg>
          </motion.div>
        </div>

        {/* Ondas suaves de luz debajo del vinilo */}
        <div className="flex items-end justify-center gap-1.5 h-7 mt-5" aria-hidden="true">
          {[0.55, 0.9, 0.7, 1, 0.65, 0.85, 0.5, 0.92, 0.68].map((altura, idx) => (
            <motion.span
              key={idx}
              className="w-1 rounded-full bg-gradient-to-t from-champan/35 to-champanClaro"
              animate={{ height: [`${altura * 10}px`, `${altura * 24}px`, `${altura * 10}px`] }}
              transition={{
                duration: 1.1 + (idx % 4) * 0.22,
                delay: idx * 0.08,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>

        <div className="mt-4 space-y-1">
          <div className="inline-flex items-center gap-1.5 text-champanClaro">
            <Music className="w-3.5 h-3.5" strokeWidth={1.6} />
            <p className="font-display text-xl font-medium">{C.dia28.cancionTitulo}</p>
          </div>
          <p className="text-xs tracking-[0.14em] uppercase text-marfil/60">
            {C.dia28.cancionArtista}
          </p>
        </div>
      </div>

      {/* Carta y frase destacada de la letra */}
      <div className="rounded-3xl p-[1px] bg-gradient-to-b from-champan/45 via-champan/20 to-champan/35">
        <div className="rounded-[23px] bg-gradient-to-b from-[#170b14]/95 via-[#120b15]/95 to-[#0b0e18]/95 px-6 py-7 space-y-5 relative">
          <div className="pointer-events-none absolute inset-3 rounded-2xl border border-champan/15" />

          {/* Frase destacada en tipografía manuscrita */}
          <blockquote className="relative text-center border-b border-champan/15 pb-5">
            <p className="font-script text-[1.75rem] leading-snug text-champanClaro whitespace-pre-line">
              {C.dia28.fraseLetra}
            </p>
          </blockquote>

          <div className="relative space-y-4 text-[15px] leading-[1.82] text-marfil/90 font-light">
            {C.dia28.cartaParrafos.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="relative pt-2 flex items-center justify-center gap-2 text-xs text-champan/70">
            <Disc3 className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>{C.dia28.notaPie}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
