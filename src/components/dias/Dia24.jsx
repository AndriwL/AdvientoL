import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Sparkles } from 'lucide-react'
import C from '../../data/contenido'
import {
  guardarEsferas24Encendidas,
  obtenerEsferas24Encendidas,
} from '../../utils/storage'

const ESFERAS = [
  { x: 140, y: 86 },
  { x: 112, y: 136 },
  { x: 168, y: 136 },
  { x: 88, y: 188 },
  { x: 140, y: 184 },
  { x: 192, y: 188 },
]

const COLORES_ORO = ['#e6c27a', '#f7df9c', '#fdf6ec']

/**
 * 24 de Diciembre - Nochebuena
 * Árbol minimalista en SVG con líneas doradas brillantes y 6 esferas interactivas.
 */
export default function Dia24() {
  const [encendidas, setEncendidas] = useState(() => obtenerEsferas24Encendidas())
  const [activa, setActiva] = useState(() => {
    const prev = obtenerEsferas24Encendidas()
    return prev.length > 0 ? prev[prev.length - 1] : null
  })

  const todasEncendidas = encendidas.length >= ESFERAS.length

  const tocarEsfera = (indice) => {
    setActiva(indice)
    if (encendidas.includes(indice)) return

    const nuevas = [...encendidas, indice]
    setEncendidas(nuevas)
    guardarEsferas24Encendidas(nuevas)

    if (nuevas.length === ESFERAS.length) {
      confetti({
        particleCount: 100,
        spread: 75,
        origin: { y: 0.55 },
        colors: COLORES_ORO,
        disableForReducedMotion: true,
      })
    }
  }

  const cualidadActual = activa !== null ? C.dia24.cualidades[activa] : null

  return (
    <div className="space-y-6 pb-8">
      <header className="text-center space-y-2">
        <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-champan/85">
          <Sparkles className="w-3.5 h-3.5" strokeWidth={1.6} />
          <span>{C.dia24.fecha}</span>
        </p>
        <h2 className="font-display text-3xl font-medium brillo-oro-texto">
          {C.dia24.titulo}
        </h2>
        <p className="text-sm text-marfil/75 leading-relaxed max-w-[310px] mx-auto">
          {C.dia24.subtitulo}
        </p>
      </header>

      {/* Árbol minimalista dorado en SVG */}
      <div className="tarjeta-cristal rounded-3xl px-4 pt-5 pb-6 text-center relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-56 h-40 rounded-full blur-3xl opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(247,223,156,0.35) 0%, rgba(9,13,22,0) 70%)',
          }}
        />

        <svg viewBox="0 0 280 278" className="w-full max-w-[285px] mx-auto h-auto overflow-visible select-none">
          <defs>
            <linearGradient id="lineaArbolOro" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff3cf" />
              <stop offset="50%" stopColor="#e6c27a" />
              <stop offset="100%" stopColor="#b9893a" />
            </linearGradient>
            <linearGradient id="rellenoArbol" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e6c27a" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#e6c27a" stopOpacity="0.02" />
            </linearGradient>
            <radialGradient id="esferaEncendida" cx="35%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#fffdf4" />
              <stop offset="35%" stopColor="#f7df9c" />
              <stop offset="80%" stopColor="#d9a84f" />
              <stop offset="100%" stopColor="#9c6f26" />
            </radialGradient>
            <radialGradient id="haloEsfera" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f7df9c" stopOpacity="0.72" />
              <stop offset="55%" stopColor="#e6c27a" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#e6c27a" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Estrella superior */}
          <motion.g
            animate={{ opacity: [0.8, 1, 0.8], scale: [0.97, 1.04, 0.97] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '140px', originY: '28px' }}
          >
            <circle cx="140" cy="28" r="18" fill="url(#haloEsfera)" opacity="0.65" />
            <path
              d="M140 13 L143.6 23.6 L154.5 24 L145.8 30.6 L149 41 L140 34.8 L131 41 L134.2 30.6 L125.5 24 L136.4 23.6 Z"
              fill="url(#lineaArbolOro)"
            />
          </motion.g>

          {/* Capas del árbol en líneas doradas minimalistas */}
          <path
            d="M140 44 L86 112 Q140 124 194 112 Z"
            fill="url(#rellenoArbol)"
            stroke="url(#lineaArbolOro)"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M140 92 L64 168 Q140 184 216 168 Z"
            fill="url(#rellenoArbol)"
            stroke="url(#lineaArbolOro)"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M140 144 L44 228 Q140 248 236 228 Z"
            fill="url(#rellenoArbol)"
            stroke="url(#lineaArbolOro)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Líneas de guirnalda sutiles */}
          <path
            d="M96 105 Q140 125 184 105 M76 160 Q140 186 204 160 M58 218 Q140 248 222 218"
            fill="none"
            stroke="#e6c27a"
            strokeOpacity="0.28"
            strokeWidth="0.9"
            strokeDasharray="3 4"
          />

          {/* Base / tronco estilizado */}
          <line x1="140" y1="238" x2="140" y2="260" stroke="url(#lineaArbolOro)" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="114" y1="260" x2="166" y2="260" stroke="url(#lineaArbolOro)" strokeOpacity="0.65" strokeWidth="1.4" strokeLinecap="round" />

          {/* 6 Esferas interactivas */}
          {ESFERAS.map((pos, idx) => {
            const estaEncendida = encendidas.includes(idx)
            const esActiva = activa === idx

            return (
              <g
                key={idx}
                onClick={() => tocarEsfera(idx)}
                role="button"
                tabIndex={0}
                aria-label={`Esfera ${idx + 1}`}
                style={{ cursor: 'pointer' }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    tocarEsfera(idx)
                  }
                }}
              >
                {/* Halo cálido cuando está encendida */}
                {estaEncendida && (
                  <motion.circle
                    cx={pos.x}
                    cy={pos.y}
                    r={esActiva ? 26 : 21}
                    fill="url(#haloEsfera)"
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: [0.95, 1.12, 0.98], opacity: [0.75, 1, 0.8] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  />
                )}

                {/* Hilo superior de la esfera */}
                <line
                  x1={pos.x}
                  y1={pos.y - 16}
                  x2={pos.x}
                  y2={pos.y - 10}
                  stroke="#e6c27a"
                  strokeOpacity={estaEncendida ? 0.85 : 0.35}
                  strokeWidth="1"
                />

                {/* Cuerpo de la esfera */}
                <motion.circle
                  cx={pos.x}
                  cy={pos.y}
                  r="11.5"
                  fill={estaEncendida ? 'url(#esferaEncendida)' : '#170a14'}
                  stroke={estaEncendida ? '#fff7dc' : '#e6c27a'}
                  strokeOpacity={estaEncendida ? 0.9 : 0.42}
                  strokeWidth={esActiva ? 1.8 : 1.2}
                  whileTap={{ scale: 0.9 }}
                />

                {/* Reflejo sutil si está encendida */}
                {estaEncendida && (
                  <circle cx={pos.x - 3.6} cy={pos.y - 3.6} r="2.2" fill="#ffffff" fillOpacity="0.65" />
                )}

                {/* Área táctil amplia */}
                <circle cx={pos.x} cy={pos.y} r="22" fill="transparent" />
              </g>
            )
          })}
        </svg>

        <p className="mt-2 text-xs tracking-[0.16em] uppercase text-champan/75">
          {C.dia24.progresoTexto.replace('{n}', String(encendidas.length))}
        </p>
      </div>

      {/* Cualidad desplegada debajo al tocar una esfera */}
      <AnimatePresence mode="wait">
        {cualidadActual ? (
          <motion.div
            key={activa}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="tarjeta-cristal rounded-3xl px-6 py-5 text-center space-y-2"
          >
            {typeof cualidadActual === 'string' ? (
              <>
                <p className="text-[10px] uppercase tracking-[0.22em] text-champan/80">
                  Luz {activa + 1} de {ESFERAS.length}
                </p>
                <p className="font-display italic text-lg text-marfil/95 leading-relaxed">
                  “{cualidadActual}”
                </p>
              </>
            ) : (
              <>
                <p className="font-display text-xl text-champanClaro font-medium">
                  {cualidadActual.titulo}
                </p>
                <p className="text-sm text-marfil/85 leading-relaxed font-light">
                  {cualidadActual.detalle}
                </p>
              </>
            )}
          </motion.div>
        ) : (
          <motion.p
            key="instruccion"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-sm text-marfil/60 italic"
          >
            {C.dia24.instruccionEsferas}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Nota final al encender las 6 esferas */}
      <AnimatePresence>
        {todasEncendidas && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl p-[1px] bg-gradient-to-b from-champan/50 via-champan/20 to-champan/45"
          >
            <div className="rounded-[23px] bg-gradient-to-b from-[#1a0b15] to-[#0b0e18] px-6 py-6 text-center space-y-2">
              <p className="font-script text-3xl text-champanClaro">
                {C.dia24.tituloNotaFinal}
              </p>
              <p className="text-sm text-marfil/85 leading-relaxed font-light">
                {C.dia24.notaFinal}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
