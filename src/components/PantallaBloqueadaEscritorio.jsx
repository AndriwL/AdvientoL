import { motion } from 'framer-motion'
import { Smartphone } from 'lucide-react'
import C from '../data/contenido'
import AmbienteMagico from './AmbienteMagico'

/**
 * Pantalla elegante mostrada cuando la web se abre en pantallas mayores a 768px.
 */
export default function PantallaBloqueadaEscritorio() {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center p-8 overflow-hidden">
      <AmbienteMagico />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-md w-full tarjeta-cristal rounded-3xl px-9 py-12 text-center"
      >
        {/* Filigrana superior */}
        <div className="flex items-center justify-center gap-3 mb-7">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-champan/60" />
          <Smartphone className="w-4 h-4 text-champan/85" strokeWidth={1.5} />
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-champan/60" />
        </div>

        {/* Sobre dorado en SVG fino */}
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto w-44 mb-7"
        >
          <svg viewBox="0 0 220 150" className="w-full h-auto drop-shadow-[0_12px_28px_rgba(230,194,122,0.16)]">
            <defs>
              <linearGradient id="sobreFondoDesk" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#2c0915" />
                <stop offset="100%" stopColor="#120b15" />
              </linearGradient>
              <linearGradient id="oroFinoDesk" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f7df9c" />
                <stop offset="50%" stopColor="#e6c27a" />
                <stop offset="100%" stopColor="#b88b41" />
              </linearGradient>
            </defs>

            <rect
              x="12"
              y="16"
              width="196"
              height="118"
              rx="12"
              fill="url(#sobreFondoDesk)"
              stroke="url(#oroFinoDesk)"
              strokeWidth="1.6"
            />
            <rect
              x="18"
              y="22"
              width="184"
              height="106"
              rx="8"
              fill="none"
              stroke="#e6c27a"
              strokeOpacity="0.25"
              strokeWidth="0.9"
            />
            <path
              d="M14 20 L110 86 L206 20"
              fill="none"
              stroke="url(#oroFinoDesk)"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path
              d="M16 130 L84 74 M204 130 L136 74"
              fill="none"
              stroke="#e6c27a"
              strokeOpacity="0.32"
              strokeWidth="1"
            />
            {/* Sello dorado central con monograma L & P */}
            <circle cx="110" cy="84" r="19" fill="url(#oroFinoDesk)" />
            <circle cx="110" cy="84" r="15" fill="none" stroke="#260711" strokeOpacity="0.35" strokeWidth="0.9" />
            <text
              x="110"
              y="88"
              textAnchor="middle"
              fill="#260711"
              fillOpacity="0.9"
              fontFamily='"Playfair Display", Georgia, serif'
              fontSize="10.5"
              fontWeight="600"
              letterSpacing="0.6"
            >
              {C.monograma}
            </text>
          </svg>
        </motion.div>

        <p className="font-script text-3xl text-champanClaro mb-3">
          {C.pantallaBloqueada.dedicatoria}
        </p>

        <h1 className="font-display text-2xl leading-snug text-marfil font-medium">
          {C.pantallaBloqueada.titulo}
        </h1>

        <p className="mt-4 text-sm leading-relaxed text-marfil/70">
          {C.pantallaBloqueada.subtitulo}
        </p>
      </motion.div>
    </div>
  )
}
