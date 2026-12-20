import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import C from '../../data/contenido'
import {
  guardarPromesas29Volteadas,
  obtenerPromesas29Volteadas,
} from '../../utils/storage'

const CONSTELACIONES = [
  // Constelación 1
  {
    puntos: [
      [34, 34],
      [68, 24],
      [96, 54],
      [60, 74],
      [38, 62],
    ],
    lineas: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 0],
    ],
  },
  // Constelación 2
  {
    puntos: [
      [28, 52],
      [54, 28],
      [82, 36],
      [98, 64],
      [58, 72],
    ],
    lineas: [
      [0, 1],
      [1, 2],
      [2, 3],
      [1, 4],
    ],
  },
  // Constelación 3
  {
    puntos: [
      [32, 30],
      [64, 42],
      [94, 26],
      [80, 68],
      [42, 74],
    ],
    lineas: [
      [0, 1],
      [1, 2],
      [1, 3],
      [3, 4],
      [4, 0],
    ],
  },
  // Constelación 4
  {
    puntos: [
      [64, 20],
      [88, 42],
      [76, 72],
      [44, 68],
      [34, 38],
    ],
    lineas: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 0],
      [0, 2],
    ],
  },
]

function ConstelacionSvg({ indice }) {
  const c = CONSTELACIONES[indice % CONSTELACIONES.length]
  return (
    <svg viewBox="0 0 128 96" className="w-28 h-22 mx-auto overflow-visible">
      {c.lineas.map(([a, b], idx) => (
        <line
          key={idx}
          x1={c.puntos[a][0]}
          y1={c.puntos[a][1]}
          x2={c.puntos[b][0]}
          y2={c.puntos[b][1]}
          stroke="#e6c27a"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeDasharray="2 2"
        />
      ))}
      {c.puntos.map(([x, y], idx) => (
        <g key={idx}>
          <circle cx={x} cy={y} r="5.5" fill="#f7df9c" fillOpacity="0.16" />
          <circle cx={x} cy={y} r="2.2" fill="#f7df9c" />
        </g>
      ))}
    </svg>
  )
}

/**
 * 29 de Diciembre - Cartas de promesas
 * 4 tarjetas con giro 3D (Flip Cards), dorso de constelaciones doradas
 * y promesas románticas para el próximo año juntos.
 */
export default function Dia29() {
  const [volteadas, setVolteadas] = useState(() => obtenerPromesas29Volteadas())

  const alternarCarta = (idx) => {
    const nuevas = volteadas.includes(idx)
      ? volteadas.filter((item) => item !== idx)
      : [...volteadas, idx]
    setVolteadas(nuevas)
    guardarPromesas29Volteadas(nuevas)
  }

  return (
    <div className="space-y-6 pb-8">
      <header className="text-center space-y-2">
        <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-champan/85">
          <Sparkles className="w-3.5 h-3.5" strokeWidth={1.6} />
          <span>{C.dia29.fecha}</span>
        </p>
        <h2 className="font-display text-3xl font-medium brillo-oro-texto">
          {C.dia29.titulo}
        </h2>
        <p className="text-sm text-marfil/75 leading-relaxed max-w-[310px] mx-auto">
          {C.dia29.subtitulo}
        </p>
      </header>

      <div className="grid grid-cols-2 gap-3.5">
        {C.dia29.promesas.map((item, idx) => {
          const abierta = volteadas.includes(idx)

          return (
            <div
              key={idx}
              style={{ perspective: 1000 }}
              className="h-56"
            >
              <motion.button
                type="button"
                onClick={() => alternarCarta(idx)}
                animate={{ rotateY: abierta ? 180 : 0 }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformStyle: 'preserve-3d' }}
                aria-label={abierta ? item.titulo : `Revelar promesa ${idx + 1}`}
                className="relative w-full h-full focus:outline-none cursor-pointer text-center"
              >
                {/* Dorso con constelaciones doradas */}
                <div
                  style={{ backfaceVisibility: 'hidden' }}
                  className="absolute inset-0 rounded-2xl tarjeta-cristal px-3 py-5 flex flex-col items-center justify-between overflow-hidden"
                >
                  <div className="pointer-events-none absolute inset-2 rounded-xl border border-champan/20" />
                  <span className="text-[10px] uppercase tracking-[0.2em] text-champan/70 relative z-10">
                    0{idx + 1}
                  </span>
                  <div className="relative z-10">
                    <ConstelacionSvg indice={idx} />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-champanClaro/80 relative z-10">
                    {C.dia29.etiquetaReverso}
                  </span>
                </div>

                {/* Frente con la promesa revelada */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                  className="absolute inset-0 rounded-2xl p-[1px] bg-gradient-to-b from-champan/55 via-champan/25 to-champan/45 shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
                >
                  <div className="w-full h-full rounded-[15px] bg-gradient-to-b from-[#1a0b15] via-[#130a14] to-[#0b0e18] px-3.5 py-4 flex flex-col items-center justify-center relative">
                    <div className="pointer-events-none absolute inset-2 rounded-xl border border-champan/15" />
                    <Sparkles className="w-3.5 h-3.5 text-champanClaro mb-2 shrink-0 relative z-10" strokeWidth={1.6} />
                    <h3 className="font-display text-sm font-medium text-champanClaro leading-snug mb-2 relative z-10">
                      {item.titulo}
                    </h3>
                    <p className="text-[12px] leading-relaxed text-marfil/85 font-light relative z-10">
                      {item.texto}
                    </p>
                  </div>
                </div>
              </motion.button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
