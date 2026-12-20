import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import C from '../data/contenido'

export const TOTAL_VELAS = 5
const POSICIONES_VELAS = [96, 123, 150, 177, 204]

/**
 * Pastel de cumpleaños estilizado en SVG (crema, vino y oro champán)
 * con 5 velas interactivas con llamas animadas y humo al apagarse.
 */
export default function PastelCumpleanos({ velasApagadas, onApagarVela }) {
  const [humoActivo, setHumoActivo] = useState([])
  const todasApagadas = velasApagadas.length >= TOTAL_VELAS
  const restantes = Math.max(0, TOTAL_VELAS - velasApagadas.length)

  const manejarToqueVela = (index) => {
    if (velasApagadas.includes(index)) return
    setHumoActivo((prev) => [...prev, index])
    onApagarVela(index)
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="tarjeta-cristal rounded-3xl px-5 pt-7 pb-6 text-center relative overflow-hidden"
    >
      {/* Brillo sutil superior cuando quedan velas encendidas */}
      <motion.div
        animate={{ opacity: todasApagadas ? 0.18 : 0.48 }}
        transition={{ duration: 0.8 }}
        className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-64 h-44 rounded-full blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(247,223,156,0.34) 0%, rgba(230,194,122,0) 70%)',
        }}
      />

      <p className="text-xs uppercase tracking-[0.2em] text-champan/80 font-medium">
        {todasApagadas ? C.cumple.fechaEtiqueta : C.cumple.instruccionVelas}
      </p>

      {/* SVG detallado del pastel */}
      <div className="relative mx-auto w-full max-w-[300px] mt-2 select-none">
        <svg viewBox="0 0 300 265" className="w-full h-auto overflow-visible">
          <defs>
            <linearGradient id="oroPedestal" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#9d7330" />
              <stop offset="30%" stopColor="#f7df9c" />
              <stop offset="55%" stopColor="#e6c27a" />
              <stop offset="80%" stopColor="#f7df9c" />
              <stop offset="100%" stopColor="#8d6528" />
            </linearGradient>
            <linearGradient id="pisoVino" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5e1328" />
              <stop offset="100%" stopColor="#280712" />
            </linearGradient>
            <linearGradient id="pisoCrema" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fdf6ec" />
              <stop offset="100%" stopColor="#e8d6bc" />
            </linearGradient>
            <linearGradient id="velaOro" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#c79a4b" />
              <stop offset="45%" stopColor="#f9e6b3" />
              <stop offset="100%" stopColor="#b9893a" />
            </linearGradient>
            <radialGradient id="auraLlama" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffe7a3" stopOpacity="0.8" />
              <stop offset="55%" stopColor="#e6c27a" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#e6c27a" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="llamaExterna" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff7dc" />
              <stop offset="45%" stopColor="#f7df9c" />
              <stop offset="100%" stopColor="#e08b36" />
            </linearGradient>
          </defs>

          {/* Sombra suave bajo el pedestal */}
          <ellipse cx="150" cy="248" rx="92" ry="8" fill="#04050a" fillOpacity="0.6" />

          {/* Pedestal dorado */}
          <path d="M104 244 L196 244 C184 236 168 232 162 228 L138 228 C132 232 116 236 104 244 Z" fill="url(#oroPedestal)" />
          <rect x="142" y="212" width="16" height="18" rx="4" fill="url(#oroPedestal)" />
          <rect x="44" y="206" width="212" height="8" rx="4" fill="url(#oroPedestal)" />
          <line x1="56" y1="208" x2="244" y2="208" stroke="#fff7dc" strokeOpacity="0.55" strokeWidth="1" />

          {/* Piso inferior (vino profundo) */}
          <rect
            x="60"
            y="148"
            width="180"
            height="58"
            rx="10"
            fill="url(#pisoVino)"
            stroke="#e6c27a"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          {/* Cinta dorada en el piso inferior */}
          <rect x="60" y="188" width="180" height="7" fill="url(#oroPedestal)" fillOpacity="0.88" />
          {/* Glaseado crema superior del piso inferior */}
          <path
            d="M60 156 C60 148 66 146 74 146 L226 146 C234 146 240 148 240 156 L240 162 C233 170 223 160 216 167 C209 174 198 161 190 166 C181 172 172 160 162 167 C153 174 143 161 134 166 C125 171 115 160 105 166 C96 172 86 159 77 166 C69 172 60 166 60 162 Z"
            fill="url(#pisoCrema)"
          />

          {/* Piso superior (crema marfil) */}
          <rect
            x="84"
            y="102"
            width="132"
            height="46"
            rx="9"
            fill="url(#pisoCrema)"
            stroke="#e6c27a"
            strokeOpacity="0.6"
            strokeWidth="1.2"
          />
          {/* Cinta vino y detalles dorados del piso superior */}
          <rect x="84" y="136" width="132" height="6" fill="#4f1022" />
          <line x1="84" y1="136" x2="216" y2="136" stroke="#e6c27a" strokeWidth="1" />
          {/* Perlas doradas decorativas */}
          {[102, 126, 150, 174, 198].map((px) => (
            <circle key={px} cx={px} cy="121" r="2.2" fill="#e6c27a" />
          ))}
          {/* Borde crema superior */}
          <path
            d="M84 109 C84 102 90 100 98 100 L202 100 C210 100 216 102 216 109 L216 113 C208 119 200 111 191 116 C182 121 173 111 164 116 C155 121 146 111 137 116 C128 121 119 111 110 116 C101 121 92 112 84 114 Z"
            fill="#fffaf1"
          />

          {/* 5 Velas interactivas */}
          {POSICIONES_VELAS.map((x, idx) => {
            const estaApagada = velasApagadas.includes(idx)
            const mostrarHumo = estaApagada && humoActivo.includes(idx)

            return (
              <g
                key={idx}
                onClick={() => manejarToqueVela(idx)}
                style={{ cursor: estaApagada ? 'default' : 'pointer' }}
                role="button"
                tabIndex={estaApagada ? -1 : 0}
                aria-label={estaApagada ? `Vela ${idx + 1} apagada` : `Apagar vela ${idx + 1}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    manejarToqueVela(idx)
                  }
                }}
              >
                {/* Cuerpo de la vela */}
                <rect x={x - 3.6} y="64" width="7.2" height="37" rx="3" fill="url(#velaOro)" />
                {/* Brillo vertical sutil */}
                <line x1={x - 1.2} y1="67" x2={x - 1.2} y2="98" stroke="#fff9e8" strokeOpacity="0.55" strokeWidth="1" />
                {/* Pabilo */}
                <line x1={x} y1="59" x2={x} y2="64" stroke="#2a1610" strokeWidth="1.4" strokeLinecap="round" />

                {/* Llama animada mientras está encendida */}
                <AnimatePresence>
                  {!estaApagada && (
                    <motion.g
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.2, y: -4 }}
                      transition={{ duration: 0.22 }}
                      style={{ originX: `${x}px`, originY: '59px' }}
                    >
                      {/* Aura cálida */}
                      <motion.circle
                        cx={x}
                        cy="49"
                        r="18"
                        fill="url(#auraLlama)"
                        animate={{ scale: [0.92, 1.12, 0.96], opacity: [0.75, 1, 0.8] }}
                        transition={{
                          duration: 1.4 + idx * 0.15,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      />
                      {/* Llama principal parpadeante */}
                      <motion.g
                        style={{ originX: `${x}px`, originY: '59px' }}
                        animate={{
                          scaleY: [1, 1.1, 0.95, 1.06, 1],
                          scaleX: [1, 0.94, 1.04, 0.97, 1],
                          rotate: [-2, 2.5, -1.5, 1.8, -2],
                        }}
                        transition={{
                          duration: 1.15 + idx * 0.13,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      >
                        <path
                          d={`M${x} 38 C${x + 5.8} 47 ${x + 5.2} 57 ${x} 59 C${x - 5.2} 57 ${x - 5.8} 47 ${x} 38 Z`}
                          fill="url(#llamaExterna)"
                        />
                        <path
                          d={`M${x} 45 C${x + 2.6} 50 ${x + 2.4} 56 ${x} 57.5 C${x - 2.4} 56 ${x - 2.6} 50 ${x} 45 Z`}
                          fill="#fffdf5"
                        />
                      </motion.g>
                    </motion.g>
                  )}
                </AnimatePresence>

                {/* Humo suave al apagar la vela */}
                {mostrarHumo && (
                  <motion.g
                    initial={{ opacity: 0.75, y: 0, scale: 0.8 }}
                    animate={{ opacity: 0, y: -28, scale: 1.25 }}
                    transition={{ duration: 1.35, ease: 'easeOut' }}
                  >
                    <path
                      d={`M${x} 58 Q${x - 5} 48 ${x + 2} 39 Q${x + 6} 31 ${x - 1} 23`}
                      fill="none"
                      stroke="#fdf6ec"
                      strokeOpacity="0.45"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                    <circle cx={x + 1} cy="40" r="2.6" fill="#fdf6ec" fillOpacity="0.18" />
                  </motion.g>
                )}

                {/* Área táctil amplia para móvil */}
                <rect x={x - 13} y="24" width="26" height="82" fill="transparent" />
              </g>
            )
          })}
        </svg>
      </div>

      {/* Estado debajo del pastel */}
      <div className="mt-3 min-h-[64px] flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {todasApagadas ? (
            <motion.div
              key="deseo"
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-1.5"
            >
              <div className="inline-flex items-center gap-2 text-champanClaro">
                <Sparkles className="w-4 h-4" strokeWidth={1.6} />
                <p className="font-display text-2xl font-medium tracking-wide brillo-oro-texto">
                  {C.cumple.deseoCumplido}
                </p>
                <Sparkles className="w-4 h-4" strokeWidth={1.6} />
              </div>
              <p className="text-xs text-marfil/70 max-w-[280px] mx-auto leading-relaxed">
                {C.cumple.subtituloDeseo}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="restantes"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-2"
            >
              <p className="text-sm text-marfil/75">
                {restantes === 1
                  ? C.cumple.velasRestantesSingular
                  : C.cumple.velasRestantesPlural.replace('{n}', String(restantes))}
              </p>
              {/* Indicador discreto de progreso de velas */}
              <div className="flex items-center gap-1.5">
                {POSICIONES_VELAS.map((_, idx) => {
                  const apagada = velasApagadas.includes(idx)
                  return (
                    <span
                      key={idx}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        apagada ? 'w-4 bg-champan/35' : 'w-1.5 bg-champanClaro shadow-[0_0_8px_rgba(247,223,156,0.8)]'
                      }`}
                    />
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  )
}
