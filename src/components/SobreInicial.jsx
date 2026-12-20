import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import C from '../data/contenido'

/**
 * Pantalla inicial de bienvenida con el sobre sellado en lacre dorado.
 * Al tocar el sello se ejecuta onAbrir inmediatamente dentro del evento onClick
 * (requisito indispensable para desbloquear Audio en iOS/Android).
 */
export default function SobreInicial({ onAbrir }) {
  const [abriendo, setAbriendo] = useState(false)

  const manejarApertura = () => {
    if (abriendo) return
    setAbriendo(true)
    onAbrir()
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(6px)' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 min-h-[100dvh] flex flex-col items-center justify-center px-6 py-10 text-center select-none"
    >
      {/* Destello sutil detrás del sobre */}
      <div
        className="absolute w-80 h-80 rounded-full pointer-events-none opacity-45 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(230,194,122,0.22) 0%, rgba(38,7,17,0) 70%)',
        }}
      />

      {/* Dedicatoria manuscrita */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: abriendo ? 0 : 1, y: abriendo ? -10 : 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="mb-8"
      >
        <p className="font-script text-[2.65rem] leading-none text-champanClaro drop-shadow-[0_2px_14px_rgba(230,194,122,0.35)]">
          {C.sobre.titulo}
        </p>
        <div className="mt-3 flex items-center justify-center gap-2.5 text-champan/60">
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-champan/50" />
          <Sparkles className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-champan/50" />
        </div>
      </motion.div>

      {/* Sobre interactivo en SVG */}
      <motion.button
        type="button"
        onClick={manejarApertura}
        disabled={abriendo}
        aria-label={C.sobre.subtitulo}
        whileTap={{ scale: 0.97 }}
        initial={{ opacity: 0, y: 22 }}
        animate={{
          opacity: 1,
          y: abriendo ? -12 : 0,
          scale: abriendo ? 1.04 : 1,
        }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[330px] focus:outline-none group cursor-pointer"
      >
        <svg
          viewBox="0 0 320 230"
          className="w-full h-auto overflow-visible drop-shadow-[0_22px_45px_rgba(0,0,0,0.65)]"
        >
          <defs>
            <linearGradient id="cuerpoSobre" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2c0916" />
              <stop offset="55%" stopColor="#1b0711" />
              <stop offset="100%" stopColor="#0f0b14" />
            </linearGradient>
            <linearGradient id="solapaInterior" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#140710" />
              <stop offset="100%" stopColor="#240814" />
            </linearGradient>
            <linearGradient id="solapaSuperior" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#350c1c" />
              <stop offset="100%" stopColor="#1c0812" />
            </linearGradient>
            <linearGradient id="oroChampan" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff2c9" />
              <stop offset="35%" stopColor="#f7df9c" />
              <stop offset="70%" stopColor="#e6c27a" />
              <stop offset="100%" stopColor="#b5873b" />
            </linearGradient>
            <linearGradient id="cartaInterior" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fdf6ec" />
              <stop offset="100%" stopColor="#eadcc5" />
            </linearGradient>
            <radialGradient id="haloSello" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f7df9c" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#e6c27a" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Base interior del sobre */}
          <rect
            x="16"
            y="38"
            width="288"
            height="176"
            rx="16"
            fill="url(#solapaInterior)"
            stroke="url(#oroChampan)"
            strokeWidth="1.5"
          />

          {/* Carta interior que asoma suavemente al abrir */}
          <motion.g
            initial={{ y: 0, opacity: 0.9 }}
            animate={abriendo ? { y: -44, opacity: 1 } : { y: 0, opacity: 0.9 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <rect
              x="34"
              y="52"
              width="252"
              height="148"
              rx="10"
              fill="url(#cartaInterior)"
              stroke="#e6c27a"
              strokeWidth="1"
            />
            <line x1="78" y1="78" x2="242" y2="78" stroke="#b5873b" strokeOpacity="0.35" strokeWidth="1" />
            <line x1="94" y1="92" x2="226" y2="92" stroke="#b5873b" strokeOpacity="0.25" strokeWidth="1" />
          </motion.g>

          {/* Cuerpo frontal (bolsillo inferior y laterales) */}
          <path
            d="M16 50 L160 138 L304 50 L304 198 C304 206.8 296.8 214 288 214 L32 214 C23.2 214 16 206.8 16 198 Z"
            fill="url(#cuerpoSobre)"
            stroke="url(#oroChampan)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Doble filigrana inferior */}
          <path
            d="M24 202 L116 126 M296 202 L204 126"
            fill="none"
            stroke="#e6c27a"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          <rect
            x="24"
            y="46"
            width="272"
            height="160"
            rx="11"
            fill="none"
            stroke="#e6c27a"
            strokeOpacity="0.2"
            strokeWidth="0.9"
          />

          {/* Solapa superior que se abre hacia arriba */}
          <motion.g
            style={{ originX: '160px', originY: '38px' }}
            animate={
              abriendo
                ? { scaleY: -0.78, y: -2, opacity: 0.9 }
                : { scaleY: 1, y: 0, opacity: 1 }
            }
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <path
              d="M20 42 C20 39 23 38 28 38 L292 38 C297 38 300 39 300 42 L160 136 Z"
              fill="url(#solapaSuperior)"
              stroke="url(#oroChampan)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M36 44 L160 126 L284 44"
              fill="none"
              stroke="#e6c27a"
              strokeOpacity="0.28"
              strokeWidth="0.9"
            />
          </motion.g>

          {/* Sello de lacre dorado palpitando suavemente */}
          <motion.g
            style={{ originX: '160px', originY: '134px' }}
            animate={
              abriendo
                ? { scale: 1.28, opacity: 0 }
                : { scale: [1, 1.07, 1], opacity: 1 }
            }
            transition={
              abriendo
                ? { duration: 0.35, ease: 'easeOut' }
                : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
            }
          >
            {/* Halo palpitante */}
            <motion.circle
              cx="160"
              cy="134"
              r="38"
              fill="url(#haloSello)"
              animate={{ scale: [0.92, 1.18, 0.92], opacity: [0.5, 0.9, 0.5] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Silueta orgánica de lacre */}
            <path
              d="M160 107 C173 106 184 114 186 126 C188 139 181 153 169 158 C156 163 141 158 135 147 C130 136 132 120 142 113 C147 109 153 107 160 107 Z"
              fill="url(#oroChampan)"
              stroke="#fff4d1"
              strokeOpacity="0.65"
              strokeWidth="1"
            />
            <circle
              cx="160"
              cy="134"
              r="20"
              fill="none"
              stroke="#260711"
              strokeOpacity="0.38"
              strokeWidth="1"
            />
            {/* Monograma serif L & P grabado en el sello de lacre */}
            <text
              x="160"
              y="138"
              textAnchor="middle"
              fill="#260711"
              fillOpacity="0.9"
              fontFamily='"Playfair Display", Georgia, serif'
              fontSize="12.5"
              fontWeight="600"
              letterSpacing="0.8"
            >
              {C.monograma}
            </text>
          </motion.g>
        </svg>
      </motion.button>

      {/* Indicación inferior */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: abriendo ? 0 : [0.55, 0.95, 0.55] }}
        transition={
          abriendo
            ? { duration: 0.3 }
            : { duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }
        }
        className="mt-7 text-sm tracking-[0.14em] uppercase text-champanClaro/85 font-light"
      >
        {C.sobre.subtitulo}
      </motion.p>
    </motion.div>
  )
}
